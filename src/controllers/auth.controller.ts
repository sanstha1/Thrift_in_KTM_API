import { success } from "zod";
import type { Request,Response } from "express";
import { loginUser, registerUser } from "../services/auth.service.js";
import { signToken } from "../utils/jwt.js";
import { AUTH_COOKIE, authCookieOptions } from "../utils/cookies.js";

export async function register(req:Request, res:Response) {
    const user = await registerUser(req.body);
    res.status(201).json({ success:true, data: {user} });
}

export async function login(req:Request,res:Response){
    const user = await loginUser(req.body);
    const token = signToken({userId:user.id,role:user.role});

    res.cookie(AUTH_COOKIE, token, authCookieOptions);
    res.json({success:true,data:{user}});
}

export function logout(_req:Request,res:Response){
    res.clearCookie(AUTH_COOKIE, {...authCookieOptions,maxAge:0});
    res.json({success:true, data:null});
}

export function me(req:Request,res:Response){
    res.json({ success:true, data: {user: req.user} })
}