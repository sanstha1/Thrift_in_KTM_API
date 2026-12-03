import { Router } from "express";
import { loginSchema, registerSchema } from "../schema/auth.schema.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { validate } from "../middleware/validate.js";
import { login, logout, me, register } from "../controllers/auth.controller.js";
import { authenticate } from "../middleware/authenticate.js";

export const authRouter = Router();

authRouter.post("/register", validate(registerSchema),asyncHandler(register));
authRouter.post("/login", validate(loginSchema),asyncHandler(login));
authRouter.post("/logout",logout);
authRouter.get("/me", authenticate, me);

