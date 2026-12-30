// The browser uses these limits to avoid submitting a token too early or too late.
export const MIN_SUBMIT_MS = 3_000;
export const MAX_TOKEN_AGE_MS = 30 * 60 * 1000;

const SCRIPT_PATTERN =
  /<script|<\/script>|javascript:|onerror\s*=|onload\s*=|<iframe|data:text\/html/i;

export function containsScriptPattern(value: string) {
  return SCRIPT_PATTERN.test(value);
}
