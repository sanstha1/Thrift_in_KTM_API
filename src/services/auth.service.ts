import bcrypt from "bcryptjs";
import pkg from "@prisma/client";
import { prisma } from "../lib/prisma.js";
import { AppError } from "../utils/AppError.js";
import type { LoginInput,RegisterInput } from "../schema/auth.schema.js";

const { Prisma } = pkg;

export async function registerUser(input: RegisterInput) {
  const { name, email, phone, password } = input;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    throw new AppError(409, "An account with this email already exists");
  }

  const passwordHash = await bcrypt.hash(password, 12);

  try {
    return await prisma.user.create({
      data: { name, email, phone: phone ?? null, passwordHash },
      select: { id: true, name: true, email: true, phone: true, role: true, createdAt: true },
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      throw new AppError(409, "Email or phone number is already registered");
    }
    throw error;
  }
}

export async function loginUser(input:LoginInput){
  const {email,password} = input;

  const user = await prisma.user.findUnique({where:{email}});
  const passwordMatches = user ? await bcrypt.compare(password,user.passwordHash) : false;

  if (!user || !passwordMatches){
    throw new AppError(401, "Invalid email or password");
  }
  if (!user.isActive){
    throw new AppError(403,"This account has been disabled")
  }
  return { 
    id:user.id,
    name:user.name,
    email:user.email,
    phone:user.phone,
    role:user.role};
}