import { describe, expect, test } from 'pulse:test'

const sum = (values: number[]) => values.reduce((total, n) => total + n, 0)

describe('sum', () => {
  test('includes negative numbers', () => expect(sum([3, -1, 5])).toBe(7))
  test('has an identity', () => expect(sum([])).toBe(0))
})
