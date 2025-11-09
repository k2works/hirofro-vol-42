import { describe, it, expect } from 'vitest'
import { FizzBuzz } from './fizz-buzz'

describe('FizzBuzz', () => {
  describe('三の倍数の場合', () => {
    it('3を渡したら文字列Fizzを返す', () => {
      expect(FizzBuzz.generate(3)).toBe('Fizz')
    })
  })

  describe('五の倍数の場合', () => {
    it('5を渡したら文字列Buzzを返す', () => {
      expect(FizzBuzz.generate(5)).toBe('Buzz')
    })
  })

  describe('三と五の倍数の場合', () => {
    it('15を渡したら文字列FizzBuzzを返す', () => {
      expect(FizzBuzz.generate(15)).toBe('FizzBuzz')
    })
  })

  describe('その他の数の場合', () => {
    it('1を渡したら文字列1を返す', () => {
      expect(FizzBuzz.generate(1)).toBe('1')
    })
  })

  describe('リスト生成', () => {
    it('1から100までの FizzBuzz リストを生成する', () => {
      const result = FizzBuzz.generateList()
      expect(result.length).toBe(100)
      expect(result[0]).toBe('1')
      expect(result[2]).toBe('Fizz')
      expect(result[4]).toBe('Buzz')
      expect(result[14]).toBe('FizzBuzz')
    })
  })
})
