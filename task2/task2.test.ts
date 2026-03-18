import { QuantityValidator } from 'tasks/task2';

describe('QuantityValidator', () => {
  describe('constructor', () => {
    it('throws if threshold is negative', () => {
      expect(() => new QuantityValidator(-1, 5)).toThrow();
      expect(() => new QuantityValidator(-10, 5)).toThrow();
    });

    it('throws if packageSize is zero', () => {
      expect(() => new QuantityValidator(10, 0)).toThrow();
    });

    it('throws if packageSize is negative', () => {
      expect(() => new QuantityValidator(10, -1)).toThrow();
    });

    it('does not throw for valid threshold and packageSize', () => {
      expect(() => new QuantityValidator(10, 5)).not.toThrow();
      expect(() => new QuantityValidator(0, 1)).not.toThrow();
    });
  });

  describe('validate', () => {
    const threshold = 10;
    const packageSize = 5;

    it('returns invalid when quantity is zero', () => {
      const validator = new QuantityValidator(threshold, packageSize);
      const result = validator.validate(0);
      expect(result.isValid).toBe(false);
    });

    it('returns invalid when quantity is negative', () => {
      const validator = new QuantityValidator(threshold, packageSize);
      const result = validator.validate(-1);
      expect(result.isValid).toBe(false);
    });

    it('returns valid when quantity is below threshold', () => {
      const validator = new QuantityValidator(threshold, packageSize);
      const result = validator.validate(3);
      expect(result.isValid).toBe(true);
      expect(result.error).toBeNull();
    });

    it('returns valid when quantity equals threshold and is divisible by packageSize', () => {
      const validator = new QuantityValidator(threshold, packageSize);
      const result = validator.validate(10);
      expect(result.isValid).toBe(true);
      expect(result.error).toBeNull();
    });

    it('returns valid when quantity exceeds threshold and is divisible by packageSize', () => {
      const validator = new QuantityValidator(threshold, packageSize);
      const result = validator.validate(15);
      expect(result.isValid).toBe(true);
      expect(result.error).toBeNull();
    });

    it('returns invalid when quantity equals threshold but is not divisible by packageSize', () => {
      const validator = new QuantityValidator(threshold, packageSize);
      const result = validator.validate(11);
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Quantity should be divisible by 5');
    });

    it('returns invalid when quantity exceeds threshold and is not divisible by packageSize', () => {
      const validator = new QuantityValidator(threshold, packageSize);
      const result = validator.validate(13);
      expect(result.isValid).toBe(false);
      expect(result.error).toBe('Quantity should be divisible by 5');
    });
  });
});
