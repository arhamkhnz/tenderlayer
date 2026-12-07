/** Compare form values without changing inputs or validating an unfinished form. */
export function hasMeaningfulFormChanges(current: unknown, initial: unknown): boolean {
  if (Object.is(current, initial)) return false;

  if (typeof current === "string" && typeof initial === "string") {
    return current.trim() !== initial.trim();
  }

  if (current instanceof Date && initial instanceof Date) {
    return !Object.is(current.getTime(), initial.getTime());
  }

  if (Array.isArray(current) && Array.isArray(initial)) {
    if (current.length !== initial.length) return true;
    for (let index = 0; index < current.length; index++) {
      if (hasMeaningfulFormChanges(current[index], initial[index])) return true;
    }
    return false;
  }

  if (isPlainRecord(current) && isPlainRecord(initial)) {
    const keys = Object.keys(current);
    if (keys.length !== Object.keys(initial).length) return true;

    return keys.some((key) => !Object.hasOwn(initial, key) || hasMeaningfulFormChanges(current[key], initial[key]));
  }

  // Preserve differences in non-text values and unsupported objects, such as files.
  return true;
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  if (value === null || typeof value !== "object") return false;
  const prototype: unknown = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}
