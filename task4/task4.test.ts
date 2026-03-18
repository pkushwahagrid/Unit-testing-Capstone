import { validateMathExpression } from './index';

describe('task4', () => {
  describe('validateMathExpression - positive cases', () => {
    it.each([
      ['1+1'],
      ['value+1'],
      ['(1+2)*3'],
      ['1.5+2.3'],
      ['value*value'],
      ['2^3'],
      ['10e+2'],
      ['-1+1'],
      ['1+2+3'],
    ])('returns true for "%s"', (input) => {
      expect(validateMathExpression(input)).toBe(true);
    });
  });

  describe('validateMathExpression - negative cases', () => {
    it.each([
      ['abc'],
      ['1++'],
      ['(value)'],
      ['1'],
      ['empty'],
      ['1+a'],
      ['()'],
    ])('returns false for "%s"', (input) => {
      expect(validateMathExpression(input)).toBe(false);
    });
  });
});
