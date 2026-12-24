import { z } from "zod";

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email({ message: "invalid email" }),
  password: z
    .string()
    .min(6, { message: "minimum 6 character is required" })
    .max(50, { message: "password can't be contain more than 50 character" }),
  role: z.enum(["customer"]).default("customer"),
  isVerified: z.boolean().default("false"),
  isActive: z.enum(["active"]).default("active"),
});

export default registerSchema;
