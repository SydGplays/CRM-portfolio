import jwt from "jsonwebtoken";
import { config } from "../config/env.js";

export const generateToken = (userId: string): string => {
  const secret = config.jwt.secret as string;
  return jwt.sign({ userId }, secret, {
    expiresIn: config.jwt.expiration,
  } as any);
};

export const verifyToken = (token: string): { userId: string } => {
  try {
    const secret = config.jwt.secret as string;
    const decoded = jwt.verify(token, secret) as { userId: string };
    return decoded;
  } catch (error) {
    throw new Error("Invalid or expired token");
  }
};
