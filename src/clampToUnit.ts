/**
 * A number in the range 0–1. A value outside the range becomes the nearest end.
 *
 * The package does not export it: the color helpers share it.
 */
const clampToUnit = (value: number): number => Math.min(Math.max(value, 0), 1)

export { clampToUnit }
