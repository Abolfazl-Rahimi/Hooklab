import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import UserModel from "../models/user.model.js";
import "dotenv/config";

interface authpayload extends jwt.JwtPayload {
  id: string;
}

async function isLoggedIN(req: Request, res: Response, next: NextFunction) {
  const token = req.get("auth-token");
  const secretkey = process.env.JWT_SECRET_KEY;
  if (!token) {
    return res.status(401).json({ status: "failed", message: "access denied" });
  }
  if (!secretkey) {
    throw new Error("JWT_SECRET_KEY is missing");
  }
  try {
    const decoded = jwt.verify(token, secretkey);
    if (typeof decoded === "string") {
      return;
    }
    const payload = decoded as authpayload;
    const user = await UserModel.findByPk(payload.id);
    if (!user) {
      return res.status(401).json({ status: "failed", message: "user not found" });
    }
    req.user = user;
    next();
  } catch (err) {
    res.status(400).json({ status: "failed", message: "invalid token" });
  }
}

export default isLoggedIN;
