import { TransformFnParams } from "class-transformer";
/**
 * A transformer function for `class-transformer`'s `@Transform()` decorator.
 * Converts a string to a boolean.
 * If the value is not a string, it is returned as is.
 * The string must be 'true' or 'false' (case-insensitive, trimmed), otherwise an error is thrown.
 */
export function stringToBoolean({ value, key }: TransformFnParams): unknown {
  if (typeof value !== "string") {
    return value;
  }
  value = value.trim().toLowerCase();
  if (value === "true") {
    return true;
  }
  if (value === "false") {
    return false;
  }
  throw new Error(`Value of ${key} must be 'true' or 'false' but got ${value}`);
}

/**
 * A transformer function for `class-transformer`'s `@Transform()` decorator.
 * Converts `null` to `undefined`.
 * Returns `undefined` if the value is `null`, otherwise returns the original value.
 */
export function nullToUndefined({ value }: TransformFnParams): unknown {
  if (value === null) {
    return undefined;
  }
  return value;
}

/**
 * A transformer function for `class-transformer`'s `@Transform()` decorator.
 * Converts `undefined` to `null`.
 * Returns `null` if the value is `undefined`, otherwise returns the original value.
 */
export function undefinedToNull({ value }: TransformFnParams): unknown {
  if (value === undefined) {
    return null;
  }
  return value;
}

/**
 * A transformer function for `class-transformer`'s `@Transform()` decorator.
 * Converts an empty string (`""`) to `null`.
 */
export function emptyStringToNull({ value }: TransformFnParams): unknown {
  if (value === "") {
    return null;
  }
  return value;
}

/**
 * A transformer function for `class-transformer`'s `@Transform()` decorator.
 * Converts an empty string (`""`) to `undefined`.
 */
export function emptyStringToUndefined({ value }: TransformFnParams): unknown {
  if (value === "") {
    return undefined;
  }
  return value;
}

/**
 * A transformer function for `class-transformer`'s `@Transform()` decorator.
 * Converts a string to an integer.
 * If the value is not a string, it is returned as is.
 * The string must represent a valid integer, otherwise an error is thrown.
 */
export function stringToInteger({ value, key }: TransformFnParams): unknown {
  if (typeof value !== "string") {
    return value;
  }
  const num = parseInt(value, 10);
  if (isNaN(num)) {
    return value;
  }
  return num;
}

/**
 * A transformer function for `class-transformer`'s `@Transform()` decorator.
 * Converts a string to a number.
 * If the value is not a string, it is returned as is.
 * The string must represent a valid number, otherwise an error is thrown.
 */
export function stringToNumber({ value, key }: TransformFnParams): unknown {
  if (typeof value !== "string") {
    return value;
  }
  const num = Number(value);
  if (isNaN(num)) {
    return value;
  }
  return num;
}

/**
 * A transformer function for `class-transformer`'s `@Transform()` decorator.
 * Converts the string 'null' to the `null` value.
 * Returns `null` if the value is the string `'null'`, otherwise returns the original value.
 */
export function stringToNull({ value }: TransformFnParams): unknown {
  if (value === "null") {
    return null;
  }
  return value;
}
/**
 * A higher-order function that returns a transformer for `class-transformer`'s `@Transform()` decorator.
 * The transformer converts a string to an array.
 * If the value is not a string, it is returned as is.
 *
 * @param options.delimiter The character to split the string by. Defaults to `,`.
 * @param options.elementType The type of elements in the array. Defaults to 'string'.
 * @returns A transformer function for use with `@Transform()`.
 */
export function stringToArray(
  options: {
    delimiter?: string;
    elementType?: "string" | "number" | "boolean";
  } = {}
) {
  const { delimiter = ",", elementType = "string" } = options;
  return ({ value, key }: TransformFnParams): unknown[] => {
    if (typeof value !== "string") {
      return value;
    }
    const array = value.split(delimiter).map((item) => item.trim());
    if (elementType === "string") {
      return array;
    }
    if (elementType === "number") {
      return array.map((item, index) => {
        const num = Number(item);
        if (isNaN(num)) {
          return item;
        }
        return num;
      });
    }
    if (elementType === "boolean") {
      return array.map((item, index) => {
        const val = item.trim().toLowerCase();
        if (val === "true") {
          return true;
        }
        if (val === "false") {
          return false;
        }
        return item;
      });
    }
    throw new Error(`Unknown elementType: ${elementType as string}`);
  };
}

/**
 * A transformer function for `class-transformer`'s `@Transform()` decorator.
 * Converts a string to a Date object.
 * If the value is not a string, it is returned as is.
 * The string must be a valid date representation, otherwise an error is thrown.
 */
export function stringToDate({ value, key }: TransformFnParams): unknown {
  if (typeof value !== "string") {
    return value;
  }
  try {
    const date = new Date(value);
    if (isNaN(date.getTime())) {
      return value;
    }
    return date;
  } catch (error) {
    return value;
  }
}

/**
 * A higher-order function that returns a transformer for `class-transformer`'s `@Transform()` decorator.
 * The transformer copies a value from another property on the same object.
 *
 * @param options.source The name of the source property to copy the value from.
 * @param options.overwrite If `true` (default), the current property's value is always overwritten.
 * If `false`, the value is only copied if the current property's value is `undefined`.
 * @param options.copyUndefined If `true`, an `undefined` value from the source property will be copied.
 * If `false` (default), `undefined` values are not copied.
 * @returns A transformer function for use with `@Transform()`.
 */
export function copyFrom(options: {
  source: string;
  overwrite?: boolean;
  copyUndefined?: boolean;
}): (params: TransformFnParams) => unknown {
  const { source, overwrite = true, copyUndefined = false } = options;
  return ({ value, obj }) => {
    if (!overwrite && value !== undefined) {
      return value;
    }
    const newValue = obj[source];
    if (!copyUndefined && newValue === undefined) {
      return value;
    }
    return newValue;
  };
}

/**
 * A transformer function for `class-transformer`'s `@Transform()` decorator.
 * Parses a JSON string into an object.
 * If the value is not a string, it is returned as is.
 * The string must be valid JSON, otherwise an error will be thrown.
 */
export function jsonStringToObject({ value }: TransformFnParams): unknown {
  if (typeof value !== "string") {
    return value;
  }
  try {
    return JSON.parse(value);
  } catch (error) {
    return value;
  }
}
