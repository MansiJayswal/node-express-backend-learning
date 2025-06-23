import { NextFunction, Request, Response } from "express";
import { ZodError, ZodSchema } from "zod";


//Q - Why we are using join method to get the path of the error?
//A - Because the path of the error is an array of strings and we need to join them to get the path of the error
//i.e if the path is ['name', 'firstName'] then the path of the error is 'name.firstName'

export const validate = (schema: ZodSchema) => {
    return (req: Request, res: Response, next: NextFunction) => {
      const result = schema.safeParse(req.body);
      if (!result.success) {
        const formattedErrors = result.error.errors.map((err) => ({
          path: err.path.join('.'),
          message: err.message,
        }));
        return res.status(400).json({ errors: formattedErrors });
      }
      next();
    };
  };
  

// 1. parse() — Throws on Error
// 📌 What it does:
// Validates data synchronously.
// Throws a ZodError if validation fails.

// 2. safeParse() — Safer, No Throwing
// 📌 What it does:
// Validates data without throwing.
// Returns a result object:
// { success: true, data } or { success: false, error }