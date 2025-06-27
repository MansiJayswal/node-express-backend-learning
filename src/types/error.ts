import { ResponseType } from "./response.js";

export class AppError extends Error {
  public type: keyof typeof ResponseType;

  constructor(type: keyof typeof ResponseType, message: string) {
    super(message);

    Object.setPrototypeOf(this, new.target.prototype);

    this.name = "AppError";
    this.type = type;

    Error.captureStackTrace(this, this.constructor);
  }
  toJSON() {
    return {
      name: this.name,
      type: this.type,
      message: this.message,
      stack: this.stack,
    };
  }
}
