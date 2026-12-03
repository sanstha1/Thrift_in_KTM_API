import type { Request,Response,NextFunction } from "express";
import { AUTH_COOKIE } from "../utils/cookies.js";
import { AppError } from "../utils/AppError.js";
import { verifyToken } from "../utils/jwt.js";
import { email } from "zod";
import { prisma } from "../lib/prisma.js";

export type AuthUser = {
    id : string;
    name : string;
    email : string;
    role : "CUSTOMER" | "ADMIN";
};

// It let's us write req.user anywhere in TypeScript
declare global {
    namespace Express {
        interface Request {
            user?: AuthUser;
        }
    }
}

export async function authenticate(req: Request, _res:Response,next:NextFunction){
    try{
        const token = req.cookies?.[AUTH_COOKIE];
        if (!token) throw new AppError(401, "Please log in");

        let userId: string;
        try{
            userId = verifyToken(token).userId;
        }catch{
            throw new AppError(401, "Session expired or invalid. Please log in again");
        }

        const user = await prisma.user.findUnique({
            where: {id:userId},
            select:{
                id:true,
                name:true,
                email:true,
                role:true,
                isActive:true},
        });

        if(!user|| !user.isActive){
            throw new AppError(401,"Session expired or invalid. Please log in again");
        }
        req.user = {
            id:user.id,
            name:user.name,
            email:user.email,
            role:user.role};
        next();
        
    }catch(error){
        next(error);
    }
}