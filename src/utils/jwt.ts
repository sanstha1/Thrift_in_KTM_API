import jwt from "jsonwebtoken";

function getSecret(): string{
    const secret = process.env.JWT_SECRET;
    if (!secret) throw new Error("JWT_SECRET is missing in .env");
    return secret;
}

export function signToken(payload: { userId : string; role: string }) {
    return jwt.sign(payload, getSecret(),{ expiresIn: 60 * 60 * 24 *7 }); //7 days
}

export function verifyToken(token:string):{userId:string; role:string}{
    const decoded = jwt.verify(token, getSecret());
    if (typeof decoded === "string" || typeof decoded.userId !== "string"){
        throw new Error("Invalid token payload");
    }
    return {userId:decoded.userId, role : decoded.role};
}