/**
 * A condition function for `class-validator`'s `@ValidateIf()` decorator.
 * Checks if the value is not `null`.
 *
 * ## Why using this?
 * When you use the `@IsOptional()` decorator from `class-validator`, it skips validation for both `null` and `undefined` values.
 * However, there are scenarios where you might want to validate a property only when it is not `null`, but still want to validate it when it is `undefined`.
 * This function allows you to achieve that by providing a condition that specifically checks for `null` values.
 */
export function isNotNull(_: any, value: any): boolean {
  return value !== null;
}
/**
 * A condition function for `class-validator`'s `@ValidateIf()` decorator.
 * Checks if the value is not `undefined`.
 *
 * ## Why using this?
 * When you use the `@IsOptional()` decorator from `class-validator`, it skips validation for both `null` and `undefined` values.
 * However, there are scenarios where you might want to validate a property only when it is not `undefined`, but still want to validate it when it is `null`.
 * This function allows you to achieve that by providing a condition that specifically checks for `undefined` values.
 */
export function isNotUndefined(_: any, value: any): boolean {
  return value !== undefined;
}

/**
 * A condition function for `class-validator`'s `@ValidateIf()` decorator.
 * Checks if the value is truthy.
 */
export function isTruthy(_: any, value: any): boolean {
  return !!value;
}
/**
 * A condition function for `class-validator`'s `@ValidateIf()` decorator.
 * Checks if the value is falsy.
 */
export function isFalsy(_: any, value: any): boolean {
  return !value;
}
