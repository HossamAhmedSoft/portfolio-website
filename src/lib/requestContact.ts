/** Shared intake and lookup rule, including compatibility with saved international addresses. */
export function validEmail(value: string): boolean {
  return value.length <= 150 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) &&
    !Array.from(value).some((character) => '<>"(),:;\\[]'.includes(character) ||
      character.charCodeAt(0) < 32 || character.charCodeAt(0) === 127);
}
