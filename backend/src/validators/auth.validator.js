const { z } = require("zod");

const registerSchema = z.object({
  body: z.object({
    name: z.string().min(1, "Name is required").trim(),
    email: z.string().email("Invalid email").trim().toLowerCase(),
    password: z.string().min(6, "Password must be at least 6 characters"),
    collegeName: z.string().min(1, "College name is required").trim(),
  }),
});

const loginSchema = z.object({
  body: z.object({
    email: z.string().email("Invalid email").trim().toLowerCase(),
    password: z.string().min(1, "Password is required"),
  }),
});

module.exports = { registerSchema, loginSchema };
