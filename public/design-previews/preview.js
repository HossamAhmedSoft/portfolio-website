"use strict";

(() => {
  const designs = {
    obsidian: { name: "Obsidian", reason: "هوية داكنة، مجسّم أصلي، وتركيز على هندسة الشغل.", page: "obsidian.html?v=2" },
    signature: { name: "Signature", reason: "هوية طباعية كبيرة، فهرس جانبي، ومسار أعمال غير متماثل.", page: "signature.html?v=2" }
  };
  const frame = document.querySelector("#concept-frame");
  const device = document.querySelector("#preview-device");
  const name = document.querySelector("#design-name");
  const reason = document.querySelector("#design-reason");
  const widthLabel = document.querySelector("#viewport-label");
  const standalone = document.querySelector("#standalone-link");
  const designInputs = document.querySelectorAll('input[name="design"]');
  const viewportInputs = document.querySelectorAll('input[name="viewport"]');
  const parameters = new URLSearchParams(window.location.search);
  const requested = parameters.get("design");
  let design = Object.hasOwn(designs, requested) ? requested : "obsidian";
  let viewport = parameters.get("view") === "mobile" ? "mobile" : "desktop";

  function showWidth() {
    widthLabel.textContent = `${viewport === "mobile" ? "موبايل" : "عرض مرن"} · ${frame.clientWidth} px`;
  }

  function render() {
    const selected = designs[design];
    designInputs.forEach((input) => { input.checked = input.value === design; });
    viewportInputs.forEach((input) => { input.checked = input.value === viewport; });
    device.dataset.viewport = viewport;
    name.textContent = selected.name;
    reason.textContent = selected.reason;
    standalone.href = selected.page;
    standalone.setAttribute("aria-label", `فتح ${selected.name} منفردًا في تبويب جديد`);
    frame.title = `معاينة ${selected.name} لبورتفوليو حسام أحمد`;
    if (frame.getAttribute("src") !== selected.page) frame.src = selected.page;
    parameters.set("design", design);
    parameters.set("view", viewport);
    try {
      window.history.replaceState(null, "", `?${parameters.toString()}${window.location.hash}`);
    } catch {
      // The controls still work when local-file history writes are restricted.
    }
    showWidth();
  }

  designInputs.forEach((input) => input.addEventListener("change", () => {
    if (!input.checked) return;
    design = input.value;
    render();
  }));
  viewportInputs.forEach((input) => input.addEventListener("change", () => {
    if (!input.checked) return;
    viewport = input.value;
    render();
  }));
  frame.addEventListener("load", showWidth);
  window.addEventListener("resize", showWidth);
  render();
})();
