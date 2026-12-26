export function checkCount(count: number) {
  if (!(Number.isSafeInteger(count) && count >= 0)) {
    throw new Error(`Invalid count: ${count}`);
  }
}

/**
 * Normalizes Array.slice args so that 0 <= start <= end <= length.
 */
export function normalizeSliceRange(
  length: number,
  start = 0,
  end = length,
): [start: number, end: number] {
  // Array.slice truncates fractions toward zero and treats NaN as zero.
  start = Math.trunc(start) || 0;
  end = Math.trunc(end) || 0;

  if (start < -length) start = 0;
  else if (start < 0) start += length;
  else if (start >= length) return [length, length];

  if (end >= length) end = length;
  else if (end < -length) end = 0;
  else if (end < 0) end += length;

  if (end <= start) return [start, start];
  return [start, end];
}
