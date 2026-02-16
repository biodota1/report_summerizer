import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AuthError } from "../errors/AuthError";
import getEnv from "../config/env";

export default function authenticate(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const authHeader = req.headers.authorization;

  if (!authHeader) throw new AuthError("No auth header");

  if (!authHeader.startsWith("Bearer ")) throw new AuthError("Invalid Format");

  const accessToken = authHeader.split(" ")[1];

  if (!accessToken) throw new AuthError("Missing authentication token");
  const token = getEnv("ACCESS_SECRET");

  if (!token) throw new Error("JWT_SECRET not defined");

  try {
    const decoded = jwt.verify(accessToken, token) as {
      id: string;
      role: string;
    };
    if (
      typeof decoded !== "object" ||
      decoded === null ||
      !("id" in decoded) ||
      !("role" in decoded)
    ) {
      throw new AuthError("Invalid token payload");
    }

    req.user = {
      id: decoded.id,
      role: decoded.role,
    };

    next();
  } catch (err: any) {
    next(err);
  }
}
