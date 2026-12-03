import z, { email } from "zod";

const nepalPhoneRegex = /^9[78]\d{8}$/; //as nepali phone numbers starts from 97 or 98.

export const registerSchema = z.object({
    name : z
      .string()
      .trim()
      .min(3,"Name must be at least 3 characters")
      .max (20, "Name must be at most 20 characters"),
    
    email : z
      .string()
      .trim()
      .toLowerCase()
      .email("Enter a valid email address")
      .max(30,"Email is too long"),

    phone : z
      .string()
      .regex(nepalPhoneRegex,"Enter a valid mobile number")
      .optional(),

    password : z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(30,"Password must be at most 30 characters")
      .regex(/[a-z]/,"Password needs a lowercase letter")
      .regex(/[A-Z]/, "Password needs an uppercase letter")
      .regex(/[0-9]/,"Password needs a number")
});

export const loginSchema = z.object({
    email:z.string().trim().toLowerCase().email("Enter a valid email"),
    password:z.string().min(1,"Password is required"),
})

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;