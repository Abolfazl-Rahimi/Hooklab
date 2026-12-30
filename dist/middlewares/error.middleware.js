import AppError from "../utils/app-error.js";
import winston from "winston";
const errorMiddleware = (err, req, res, next) => {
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
//# sourceMappingURL=error.middleware.js.map