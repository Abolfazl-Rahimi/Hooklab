import AppError from "../utils/app-error.js";
import winston from "winston";
import { ValidationError, UniqueConstraintError } from "sequelize";
import jwt from "jsonwebtoken";
const errorMiddleware = (err, req, res, next) => {
    let error = err;
    if (error instanceof UniqueConstraintError) {
        error = new AppError("a record with this value already exists", 409);
    }
    else if (error instanceof ValidationError) {
        error = new AppError("invalid data provided", 400);
    }
    else if (error instanceof jwt.TokenExpiredError) {
        error = new AppError("token expired", 401);
    }
    else if (error instanceof jwt.JsonWebTokenError) {
        error = new AppError("invalid token", 401);
    }
    if (error instanceof AppError) {
        return res.status(error.statusCode).json({
            status: error.status,
            message: error.message,
        });
    }
    winston.error(err.message, {
        stack: err.stack,
        method: req.method,
        url: req.originalUrl,
    });
    return res.status(500).json({
        status: "error",
        message: "internal server error",
    });
};
export default errorMiddleware;
//# sourceMappingURL=error.middleware.js.map