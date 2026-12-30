import { Request, Response, NextFunction } from "express";
import AppError from "../utils/app-error.js";
import winston from "winston";
import { defaultValueSchemable, stack } from "sequelize/lib/utils";

const errorMiddleware = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
    });
  }
  winston.error(err.message, "stack:", err.stack);

  return res.status(500).json({
    status: "error",
    Message: "internal server error",
  });
};

export default errorMiddleware;
