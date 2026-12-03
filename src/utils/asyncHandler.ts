import type { Request,Response,NextFunction,RequestHandler } from "express";
import { ne } from "zod/locales";

export const asyncHandler = 
  (fn:(req:Request,res:Response,next:NextFunction) => Promise<unknown>): RequestHandler =>
  (req,res,next) => {
    fn(req,res,next).catch(next);
  };
