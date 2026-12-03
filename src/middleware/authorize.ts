import type { Request,Response,NextFunction } from "express";
import type { AuthUser } from "./authenticate.js";
import { AppError } from "../utils/AppError.js";

export const authorize = 
   (...allowedRoles:AuthUser["role"][]) =>
   (req:Request, _res: Response, next:NextFunction) => {
    if (!req.user) return next(new AppError(401,"Please log in"));

    if (!allowedRoles.includes(req.user.role)){
        return next(new AppError(403, "You don't have permission to do this"));
    }
    next();
   };