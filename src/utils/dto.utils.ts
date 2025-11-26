import {
  ClassConstructor,
  ClassTransformOptions,
  plainToInstance,
} from "class-transformer";
import {
  validateSync,
  ValidationError,
  ValidatorOptions,
} from "class-validator";
import { PlainObject } from "../types/plain-object.type.js";

export function toDto<T extends Record<string, any>>(
  constructor: ClassConstructor<T>,
  plainObject: PlainObject<T>,
  transformOptions?: ClassTransformOptions,
  validate: boolean | ValidatorOptions = true
): T {
  const instance = plainToInstance(constructor, plainObject, transformOptions);
  if (validate) {
    const errors: ValidationError[] = validateSync(
      instance,
      typeof validate === "object" ? validate : undefined
    );
    if (errors.length > 0) {
      throw new Error(
        `An instance of ${
          constructor.name
        } has failed the validation: \n${errors
          .map((error) => validationErrorToMessage(error))
          .join(";\n")}`
      );
    }
  }
  return instance;
}

export function validationErrorToMessage(
  error: ValidationError,
  parentPath: string = ""
): string {
  let path = parentPath ? `${parentPath}.${error.property}` : error.property;
  if (error.constraints) {
    return `- ${path}: ${Object.values(error.constraints).join(", ")}`;
  }
  if (error.children && error.children.length > 0) {
    return error.children
      .map((child) => validationErrorToMessage(child, path))
      .join(";\n");
  }
  return error.toString();
}
