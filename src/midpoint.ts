import { ALPHABET, BASE } from './fractionalAlphabet'

/** The first position of an empty list. */
const MIDDLE_POSITION = 'm'

/**
 * A position between `a` and `b`. `null` is an end of the list: `a` is the start, and `b` is the end.
 *
 * An item keeps its place in a list with a `position` string, not a number index.
 * So an insert changes one row and does not number the list again.
 * A position is a base-36 fraction in the alphabet `0-9a-z` (`'m'` ≈ 0.61…). Positions compare as strings.
 * A new position does not end in `'0'`. So a smaller position is always available, and an insert between two neighbors always
 * has room.
 *
 * Old data can have a `b` that is `a` with zeros at the end, or only zeros. No position fits between or below.
 * Then the result is `''`, which sorts before each other position, or the common prefix.
 *
 * @example
 * midpoint('a', 'c')   // 'b'
 * midpoint(null, null) // 'm'
 */
const midpoint = (a: string | null, b: string | null): string => {
  if (!a && !b) return MIDDLE_POSITION

  const toDigits = (position: string): number[] =>
    position
      .toLowerCase()
      .split('')
      .map((character) => {
        const digit = ALPHABET.indexOf(character)
        return digit === -1 ? BASE - 1 : digit
      })

  const toPosition = (digits: number[]): string => digits.map((digit) => ALPHABET[digit]).join('')

  const left = a ? toDigits(a) : []
  const right = b ? toDigits(b) : []

  const output: number[] = []
  let index = 0
  /* After a digit below the digit of `b`, any later digit keeps the result below `b` */
  let isRightOpen = !b

  for (;;) {
    /* `b` ended while it was still a bound: the old data of the JSDoc */
    if (!isRightOpen && index >= right.length) {
      return !a ? '' : toPosition(output)
    }

    const leftDigit = index < left.length ? left[index] : 0
    const rightDigit = isRightOpen ? BASE : right[index]

    if (rightDigit - leftDigit > 1) {
      output.push(Math.floor((leftDigit + rightDigit) / 2))
      return toPosition(output)
    }

    output.push(leftDigit)
    if (rightDigit === leftDigit + 1) isRightOpen = true
    index++
  }
}

export { midpoint }
