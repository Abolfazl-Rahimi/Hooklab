import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import UserModel from "../models/user.model.js";
import AppError from "../utils/app-error.js";

interface AuthPayload extends jwt.JwtPayload {
  id: string;
}

async function isLoggedIN(req: Request, res: Response, next: NextFunction) {
  const token = req.get("auth-token");
  const secretKey = process.env.JWT_SECRET_KEY;

  if (!token) {
    throw new AppError("access denied", 401);
  }

  if (!secretKey) {
    throw new Error("JWT_SECRET_KEY is missing");
  }

  const decoded = jwt.verify(token, secretKey);

  if (typeof decoded === "string" || !decoded.id) {
    throw new AppError("invalid token", 401);
  }

  const payload = decoded as AuthPayload;
  const user = await UserModel.findByPk(payload.id);

  if (!user) {
    throw new AppError("user not found", 401);
  }

  req.user = user;
  next();
}

export default isLoggedIN;
