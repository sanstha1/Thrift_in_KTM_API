import type { CookieOptions } from "express";

export const AUTH_COOKIE = "token";

export const authCookieOptions: CookieOptions = {
    httpOnly:true,  //JavaScript can't read it
    secure:process.env.NODE_ENV === "production",    //HTTPS only when live
    sameSite:"lax",       //blocks most cross-site abuse
    maxAge: 1000*60*60*24*7,     //7 days (milliseconds)
    path:"/"
};