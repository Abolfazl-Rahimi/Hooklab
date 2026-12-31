import jwt from "jsonwebtoken";
import UserModel from "../models/user.model.js";
import AppError from "../utils/app-error.js";
async function isLoggedIN(req, res, next) {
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
    const payload = decoded;
    const user = await UserModel.findByPk(payload.id);
    if (!user) {
        throw new AppError("user not found", 401);
    }
    req.user = user;
    next();
}
export default isLoggedIN;
//# sourceMappingURL=auth.middleware.js.map