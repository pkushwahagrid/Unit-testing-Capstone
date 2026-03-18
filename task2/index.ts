interface IQuantityValidator {
  validate(quantity: number): { isValid: boolean; error: string | null };
}

export class QuantityValidator implements IQuantityValidator {
  constructor(
    private readonly threshold: number,
    private readonly packageSize: number
  ) {
    if (threshold < 0) {
      throw new Error('Threshold cannot be negative');
    }
    if (packageSize <= 0) {
      throw new Error('Package size must be greater than zero');
    }
  }

  public validate(quantity: number): { isValid: boolean; error: string | null } {
    if (quantity <= 0) {
      return { isValid: false, error: null };
    }
    if (quantity < this.threshold) {
      return { isValid: true, error: null };
    }
    if (quantity % this.packageSize !== 0) {
      return {
        isValid: false,
        error: `Quantity should be divisible by ${this.packageSize}`,
      };
    }
    return { isValid: true, error: null };
  }
}