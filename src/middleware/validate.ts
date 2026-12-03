import type {Request,Response,NextFunction } from "express";
import { AppError } from "../utils/AppError.js";
import type { ZodType } from "zod";

export const validate = 
  (schema:ZodType) => (req:Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success){
        const details = result.error.issues.map((issue) => ({
            field:issue.path.join("."),
            message: issue.message,
        }));
        return next(new AppError(400, "Validation failed",details));
    }

    req.body = result.data;
    next();
  }