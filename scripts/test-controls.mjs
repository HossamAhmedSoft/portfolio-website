/* Safe unit harness: no browser, network, storage, notification, or service route. */
import assert from "node:assert/strict";
import { test } from "node:test";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = fileURLToPath(new URL("..", import.meta.url));

function harness() {
  const slots = [];
  const effects = [];
  const timers = new Map();
  const frames = [];
  const modules = new Map();
  let cursor = 0;
  let timerId = 0;
  const react = {
    useState(initial) {
      const index = cursor++;
      if (!(index in slots)) slots[index] = typeof initial === "function" ? initial() : initial;
      return [slots[index], (value) => { slots[index] = typeof value === "function" ? value(slots[index]) : value; }];
    },
    useRef(initial) {
      const index = cursor++;
      if (!(index in slots)) slots[index] = { current: initial };
      return slots[index];
    },
    useId() { return react.useRef(`control-${cursor}`).current; },
    useCallback(callback) { cursor++; return callback; },
    useEffect(callback, dependencies) {
      const index = cursor++;
      const previous = slots[index];
      if (!previous || dependencies.some((value, i) => value !== previous.dependencies[i])) {
        effects.push(() => {
          previous?.cleanup?.();
          slots[index] = { dependencies, cleanup: callback() };
        });
      }
    },
  };
  const jsx = (type, props, key) => ({ type, props: props || {}, key });
  const env = {
    navigator: { clipboard: { writeText: async () => {} } },
    document: { getElementById: () => null },
    fetch: async () => { throw new Error("Unexpected transport invocation"); },
    setTimeout(callback) { const id = ++timerId; timers.set(id, callback); return id; },
    clearTimeout(id) { timers.delete(id); },
    requestAnimationFrame(callback) { frames.push(callback); return frames.length; },
  };
  const stubs = {
    react,
    "react/jsx-runtime": { jsx, jsxs: jsx, Fragment: "fragment" },
    "next/link": () => null,
    "next/navigation": { useSearchParams: () => new URLSearchParams(), useRouter: () => ({ push() {} }) },
    "lucide-react": new Proxy({}, { get: (_, name) => name }),
    "@/lib/analytics": { trackEvent() {} },
    "@/hooks/useModalAccessibility": { useModalAccessibility() {} },
    "@/components/SiteNavigation": { SiteNavigation() {} },
    "@/components/Footer": { Footer() {} },
  };
  function load(relative, append = "") {
    const file = path.resolve(root, relative);
    if (modules.has(file)) return modules.get(file).exports;
    const source = fs.readFileSync(file, "utf8") + append;
    const code = ts.transpileModule(source, {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
      fileName: file,
    }).outputText;
    const loadedModule = { exports: {} };
    modules.set(file, loadedModule);
    function scopedRequire(name) {
      if (name in stubs) return stubs[name];
      if (name.endsWith("LanguageProvider")) return { useLanguage: () => ({ isAr: false, t: load("src/data/translations.ts").translations.en }) };
      if (name.endsWith("ThemeProvider")) return { useTheme: () => ({ theme: "dark", toggleTheme() {} }) };
      if (name.includes("/icons/")) return new Proxy({}, { get: (_, key) => key });
      const resolved = name.startsWith("@/") ? path.join(root, "src", name.slice(2)) : path.resolve(path.dirname(file), name);
      const target = [resolved, `${resolved}.ts`, `${resolved}.tsx`].find((candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile());
      if (!target || !target.startsWith(path.join(root, "src") + path.sep)) throw new Error(`Module is outside the test allowlist: ${name}`);
      return load(path.relative(root, target));
    }
    vm.runInNewContext(`(function(require,module,exports){${code}\n})`, {
      URL, URLSearchParams, AbortController, console,
      get navigator() { return env.navigator; },
      get document() { return env.document; },
      fetch: (...args) => env.fetch(...args),
      setTimeout: env.setTimeout, clearTimeout: env.clearTimeout,
      requestAnimationFrame: env.requestAnimationFrame,
    }, { filename: file })(scopedRequire, loadedModule, loadedModule.exports);
    return loadedModule.exports;
  }
  return {
    load, env, timers,
    render(component, props) {
      cursor = 0;
      const result = component(props);
      while (effects.length) effects.shift()();
      return result;
    },
    flushFrames() { while (frames.length) frames.shift()(); },
    unmount() { for (const slot of slots) slot?.cleanup?.(); },
  };
}

function elements(node, predicate) {
  if (!node || typeof node !== "object") return [];
  if (Array.isArray(node)) return node.flatMap((child) => elements(child, predicate));
  return [...(predicate(node) ? [node] : []), ...elements(node.props?.children, predicate)];
}
function one(tree, predicate) {
  const matches = elements(tree, predicate);
  assert.equal(matches.length, 1, "Expected exactly one control");
  return matches[0];
}
const event = { preventDefault() {} };
const asPlain = (value) => JSON.parse(JSON.stringify(value));

test("shared button keeps native semantics, accessible props, and locks a pending action", () => {
  const h = harness();
  const { Button, buttonClassName } = h.load("src/components/ui/Button.tsx");
  const handler = () => {};
  const button = Button({ children: "Copy", onClick: handler, "aria-label": "Copy phone", loading: true });
  assert.equal(button.type, "button");
  assert.equal(button.props.type, "button");
  assert.equal(button.props.disabled, true);
  assert.equal(button.props["aria-busy"], true);
  assert.equal(button.props["aria-label"], "Copy phone");
  assert.equal(button.props.onClick, handler);
  assert.equal(Button({ type: "submit" }).props.type, "submit");
  assert.match(buttonClassName({ variant: "filter" }), /obs-control--filter/);
});

test("clipboard rejects overlapping copies and resets feedback relative to the latest success", async () => {
  const h = harness();
  const { useClipboard } = h.load("src/hooks/useClipboard.ts");
  let resolveWrite;
  const values = [];
  h.env.navigator.clipboard.writeText = (value) => { values.push(value); return new Promise((resolve) => { resolveWrite = resolve; }); };
  let hook = h.render(useClipboard);
  const first = hook.copy("email");
  await hook.copy("phone");
  assert.deepEqual(values, ["email"]);
  assert.equal(h.render(useClipboard).status, "copying");
  resolveWrite();
  await first;
  hook = h.render(useClipboard);
  assert.equal(hook.status, "copied");
  const oldTimer = [...h.timers.keys()][0];
  h.env.navigator.clipboard.writeText = async () => {};
  await hook.copy("phone");
  assert.equal(h.timers.has(oldTimer), false);
  hook = h.render(useClipboard);
  assert.equal(hook.value, "phone");
  const reset = [...h.timers.values()][0];
  reset();
  assert.equal(h.render(useClipboard).status, "idle");
  h.unmount();
  assert.equal(h.timers.size, 0);
});

test("clipboard failures expose failure instead of success, and unmounted writes schedule no reset", async () => {
  const h = harness();
  const { useClipboard } = h.load("src/hooks/useClipboard.ts");
  let hook = h.render(useClipboard);
  h.env.navigator.clipboard = undefined;
  await hook.copy("email");
  assert.equal(h.render(useClipboard).status, "error");
  let finish;
  h.env.navigator.clipboard = { writeText: () => new Promise((resolve) => { finish = resolve; }) };
  hook = h.render(useClipboard);
  const pending = hook.copy("phone");
  h.unmount();
  finish();
  await pending;
  assert.equal(h.timers.size, 0);
});

test("switching primary reconciles add-ons and filters hidden answers without deleting the draft", () => {
  const h = harness();
  const { selectPrimaryService, prepareServiceRequest } = h.load("src/lib/serviceRequestDraft.ts");
  const draft = {
    primaryService: "website-development", secondaryService: "backend-development",
    contextualAnswers: { pageCount: "five", authRequirements: "roles" }, projectTitle: "Keep this title", platforms: [],
  };
  const changed = selectPrimaryService(draft, "backend-development");
  assert.equal(changed.secondaryService, "");
  const payload = prepareServiceRequest(changed);
  assert.deepEqual(asPlain(payload.contextualAnswers), { authRequirements: "roles" });
  assert.deepEqual(asPlain(payload.platforms), []);
  assert.equal(payload.projectTitle, draft.projectTitle);
  assert.deepEqual(asPlain(draft.contextualAnswers), { pageCount: "five", authRequirements: "roles" });
  const restored = prepareServiceRequest(selectPrimaryService(changed, "website-development"));
  assert.deepEqual(asPlain(restored.contextualAnswers), { pageCount: "five" });
});

test("command options retain the combobox focus contract and active result across navigation and copying", async () => {
  const h = harness();
  const { CommandPalette } = h.load("src/components/CommandPalette.tsx");
  let closed = 0;
  const props = { isOpen: true, onClose() { closed++; }, onOpenCV() {} };
  let tree = h.render(CommandPalette, props);
  const input = () => one(tree, (node) => node.props?.role === "combobox");
  const active = () => one(tree, (node) => node.props?.role === "option" && node.props["aria-selected"]);
  assert.equal(input().props["aria-controls"], one(tree, (node) => node.props?.role === "listbox").props.id);
  assert.equal(input().props["aria-activedescendant"], active().props.id);
  const firstId = active().props.id;
  input().props.onKeyDown({ key: "ArrowDown", preventDefault() {} });
  tree = h.render(CommandPalette, props);
  assert.notEqual(active().props.id, firstId);
  assert.equal(input().props["aria-activedescendant"], active().props.id);
  input().props.onChange({ target: { value: "Copy Phone" } });
  tree = h.render(CommandPalette, props);
  let preventedFocusChange = false;
  active().props.onMouseDown({ preventDefault() { preventedFocusChange = true; } });
  assert.equal(preventedFocusChange, true);
  assert.equal(active().props.tabIndex, -1);
  active().props.onClick();
  await new Promise((resolve) => setImmediate(resolve));
  tree = h.render(CommandPalette, props);
  assert.equal(closed, 0);
  assert.equal(input().props["aria-activedescendant"], active().props.id);
  assert.ok(elements(tree, (node) => node.props?.role === "status" && node.props.children === "Copied to clipboard.").length);
  input().props.onChange({ target: { value: "no-synthetic-match" } });
  tree = h.render(CommandPalette, props);
  assert.equal(input().props["aria-activedescendant"], undefined);
  h.unmount();
});

function reviewFixture(h) {
  const { ServiceRequestWorkflow } = h.load("src/components/ServiceRequestWorkflow.tsx");
  let tree = h.render(ServiceRequestWorkflow);
  function update(name, value) {
    const field = one(tree, (node) => node.props?.name === name);
    field.props.onChange({ target: { value, checked: value } });
    tree = h.render(ServiceRequestWorkflow);
  }
  function next() {
    one(tree, (node) => node.props?.onClick?.name === "handleNext").props.onClick();
    tree = h.render(ServiceRequestWorkflow);
  }
  one(tree, (node) => node.props?.id?.endsWith("-primaryService")).props.onClick();
  tree = h.render(ServiceRequestWorkflow);
  next();
  update("projectTitle", "Synthetic control regression");
  update("description", "Synthetic project description used only in isolated tests.");
  update("ctx_pageCount", "1-5 pages");
  update("ctx_contentReadiness", "Ready");
  const web = one(tree, (node) => node.props?.["aria-pressed"] === true && node.type?.name === "Button");
  web.props.onClick();
  tree = h.render(ServiceRequestWorkflow);
  next(); next();
  update("clientName", "Synthetic Tester");
  update("clientEmail", "synthetic@example.invalid");
  next();
  update("consentGiven", true);
  next();
  one(tree, (node) => node.props?.type === "submit");
  return { ServiceRequestWorkflow, tree, render: () => h.render(ServiceRequestWorkflow) };
}

test("request submission locks duplicate events and step controls, then exposes a confirmed result", async () => {
  const h = harness();
  const fixture = reviewFixture(h);
  assert.ok(elements(fixture.tree, (node) => node.props?.children === "Not specified").length);
  let finish;
  const requests = [];
  h.env.fetch = (url, options) => { requests.push({ url, body: JSON.parse(options.body) }); return new Promise((resolve) => { finish = resolve; }); };
  const form = one(fixture.tree, (node) => node.type === "form");
  const pending = form.props.onSubmit(event);
  await form.props.onSubmit(event);
  assert.equal(requests.length, 1);
  assert.deepEqual(requests[0].body.platforms, []);
  let tree = fixture.render();
  const steps = elements(tree, (node) => node.props?.["aria-label"]?.match(/^\d\./));
  assert.equal(steps.length, 6);
  assert.ok(steps.every((step) => step.props.disabled));
  assert.equal(one(tree, (node) => node.props?.type === "submit").props.loading, true);
  finish({ ok: true, status: 200, json: async () => ({ success: true, reference: "REQ-SYNTHETIC", message: "Synthetic result" }) });
  await pending;
  tree = fixture.render();
  assert.ok(elements(tree, (node) => node.props?.children === "REQ-SYNTHETIC").length);
  assert.equal(elements(tree, (node) => node.type === "form").length, 0);
});

test("an unknown submission outcome needs deliberate retry acknowledgement and sends nothing automatically", async () => {
  const h = harness();
  const fixture = reviewFixture(h);
  let count = 0;
  h.env.fetch = async () => { count++; return { ok: true, status: 200, json: async () => { throw new Error("Response lost after simulated save"); } }; };
  await one(fixture.tree, (node) => node.type === "form").props.onSubmit(event);
  let tree = fixture.render();
  assert.equal(one(tree, (node) => node.props?.type === "submit").props.disabled, true);
  assert.ok(elements(tree, (node) => typeof node.props?.children === "string" && node.props.children.includes("may already have been received")).length);
  await one(tree, (node) => node.type === "form").props.onSubmit(event);
  assert.equal(count, 1);
  one(tree, (node) => node.type?.name === "Button" && node.props?.children === "I understand the duplicate risk — enable retry").props.onClick();
  tree = fixture.render();
  assert.equal(one(tree, (node) => node.props?.type === "submit").props.disabled, false);
  assert.equal(count, 1);
});

test("starting a new draft clears the previous uncertain outcome and allows step navigation", async () => {
  const h = harness();
  const fixture = reviewFixture(h);
  h.env.fetch = async () => { throw new Error("Synthetic connection loss"); };
  await one(fixture.tree, (node) => node.type === "form").props.onSubmit(event);
  let tree = fixture.render();
  assert.equal(one(tree, (node) => node.props?.type === "submit").props.disabled, true);
  one(tree, (node) => node.props?.onClick?.name === "clearDraft").props.onClick();
  tree = fixture.render();
  assert.equal(elements(tree, (node) => node.props?.children === "We could not confirm the submission outcome").length, 0);
  await one(tree, (node) => node.type === "form").props.onSubmit(event);
  tree = fixture.render();
  assert.equal(one(tree, (node) => node.props?.name === "projectTitle").props.value, "");
  h.unmount();
});

test("a confirmed rejection preserves the draft and allows correction without uncertain-outcome feedback", async () => {
  const h = harness();
  const fixture = reviewFixture(h);
  h.env.fetch = async () => ({ ok: false, status: 400, json: async () => ({ success: false, error: "Synthetic validation rejection" }) });
  await one(fixture.tree, (node) => node.type === "form").props.onSubmit(event);
  const tree = fixture.render();
  assert.ok(elements(tree, (node) => node.props?.children === "Synthetic validation rejection").length);
  assert.equal(one(tree, (node) => node.props?.type === "submit").props.disabled, false);
});

test("network loss, server errors, and malformed acceptance all retain an unknown submission outcome", async () => {
  const responses = [
    async () => { throw new Error("Synthetic lost connection"); },
    async () => ({ ok: false, status: 500, json: async () => ({ error: "Synthetic server failure" }) }),
    async () => ({ ok: true, status: 200, json: async () => ({ success: true }) }),
    async () => ({ ok: true, status: 200, json: async () => null }),
  ];
  for (const response of responses) {
    const h = harness();
    const fixture = reviewFixture(h);
    h.env.fetch = response;
    await one(fixture.tree, (node) => node.type === "form").props.onSubmit(event);
    const tree = fixture.render();
    assert.equal(one(tree, (node) => node.props?.type === "submit").props.disabled, true);
    assert.ok(elements(tree, (node) => typeof node.props?.children === "string" && node.props.children.includes("may already have been received")).length);
    assert.equal(elements(tree, (node) => node.props?.children === "Synthetic validation rejection").length, 0);
    h.unmount();
  }
});

test("whitespace lookup clears a previous result, focuses the reference, and performs no transport", async () => {
  const h = harness();
  const { StatusLookupForm } = h.load("src/app/services/request/status/page.tsx", "\nexport { StatusLookupForm };\n");
  let tree = h.render(StatusLookupForm, { initialRef: "" });
  let count = 0;
  h.env.fetch = async () => { count++; return { ok: true, json: async () => ({ success: true, request: { reference: "REQ-SYNTHETIC", status: "New", createdAt: "2026-12-06", updatedAt: "2026-12-06" } }) }; };
  one(tree, (node) => node.props?.name === "reference").props.onChange({ target: { value: "REQ-SYNTHETIC" } });
  tree = h.render(StatusLookupForm, { initialRef: "" });
  one(tree, (node) => node.type === "form").props.onSubmit(event);
  await new Promise((resolve) => setImmediate(resolve));
  tree = h.render(StatusLookupForm, { initialRef: "" });
  assert.equal(elements(tree, (node) => node.props?.role === "status").length, 1);
  let focused = false;
  const reference = one(tree, (node) => node.props?.name === "reference");
  reference.props.ref.current = { focus() { focused = true; } };
  reference.props.onChange({ target: { value: "   " } });
  tree = h.render(StatusLookupForm, { initialRef: "" });
  one(tree, (node) => node.type === "form").props.onSubmit(event);
  tree = h.render(StatusLookupForm, { initialRef: "" });
  assert.equal(count, 1);
  assert.equal(elements(tree, (node) => node.props?.role === "status").length, 0);
  assert.equal(one(tree, (node) => node.props?.name === "reference").props["aria-invalid"], true);
  assert.equal(focused, true);
  h.unmount();
});
