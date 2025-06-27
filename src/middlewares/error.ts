import { AppError } from "@/types/error.js";
import sendResponse from "@/utils/responseHandler.js";
import { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";

const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (err instanceof AppError)
    return sendResponse(res, err.type, {
      message: err.message,
      errors: { ...err.toJSON() },
    });

  if (err instanceof ZodError)
    return sendResponse(res, "BAD_REQUEST", {
      message: "Validation error",
      errors: err.errors,
    });

  return sendResponse(res, "INTERNAL_SERVER_ERROR", {
    message: err.message || "Internal server error",
    errors: { ...err },
  });
};

export default errorHandler;
