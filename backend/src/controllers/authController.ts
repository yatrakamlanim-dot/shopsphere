import { Request, Response } from "express";
import { z } from "zod";

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8)
});

export function register(req: Request, res: Response) {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
  res.status(201).json({ user: { id: "usr-demo", name: parsed.data.name, email: parsed.data.email } });
}

export function login(req: Request, res: Response) {
  const parsed = z.object({ email: z.string().email(), password: z.string() }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid credentials" });
  res.json({ accessToken: "demo-token", user: { id: "usr-demo", email: parsed.data.email } });
}

export function me(_req: Request, res: Response) {
  res.json({ id: "usr-demo", name: "Demo User", email: "demo@shopsphere.test", role: "customer" });
}
