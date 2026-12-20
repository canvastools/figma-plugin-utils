import type { TColor, THsl } from './colorTypes'

import { clampToUnit } from './clampToUnit'

/**
 * A color in HSL as a color in 0–1.
 *
 * The hue wraps: `-30` and `390` are `330` and `30`. So a shift of the hue needs no clamp.
 * The saturation, the lightness and the alpha are clamped to 0–1.
 *
 * @example
 * hslToColor({ h: 30, s: 1, l: 0.5, a: 1 })   // { r: 1, g: 0.5, b: 0, a: 1 }
 */
const hslToColor = (hsl: THsl): TColor => {
  const hue = ((hsl.h % 360) + 360) % 360
  const saturation = clampToUnit(hsl.s)
  const lightness = clampToUnit(hsl.l)
  const alpha = clampToUnit(hsl.a)

  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation
  const second = chroma * (1 - Math.abs(((hue / 60) % 2) - 1))
  const offset = lightness - chroma / 2
  const sector = Math.floor(hue / 60)
  const [r, g, b] = [
    [chroma, second, 0],
    [second, chroma, 0],
    [0, chroma, second],
    [0, second, chroma],
    [second, 0, chroma],
    [chroma, 0, second],
  ][sector] as [number, number, number]

  return { r: r + offset, g: g + offset, b: b + offset, a: alpha }
}

export { hslToColor }
