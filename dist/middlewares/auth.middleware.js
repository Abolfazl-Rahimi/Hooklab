import jwt from "jsonwebtoken";
import UserModel from "../models/user.model.js";
import "dotenv/config";
async function isLoggedIN(req, res, next) {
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
        const payload = decoded;
        const user = await UserModel.findByPk(payload.id);
        if (!user) {
            return res.status(401).json({ status: "failed", message: "user not found" });
        }
        req.user = user;
        next();
    }
    catch (err) {
        res.status(400).json({ status: "failed", message: "invalid token" });
    }
}
export default isLoggedIN;
//# sourceMappingURL=auth.middleware.js.map