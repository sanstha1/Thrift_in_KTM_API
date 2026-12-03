import type {Request,Response, NextFunction } from "express";
import { AppError } from "../utils/AppError.js";
import { success } from "zod";

export const errorHandler = (
    err:unknown,
    _req:Request,
    res:Response,
    _next:NextFunction
) => {
    if(err instanceof AppError){
        return res.status(err.statusCode).json({
            success:false,
            error:{ message:err.message, details:err.details},
        });
    }
    console.error(err);
    res.status(500).json({
        success:false,
        error:{message:"Something went wrong"},
    });
};