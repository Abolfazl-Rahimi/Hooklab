import BaseController from "./base.controller.js";
import User from "../models/user.model.js";
import _ from "lodash";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
dotenv.config();
const jwtKey = process.env.JWT_SECRET_KEY;
if (!jwtKey) {
    throw new Error("JWT_PRIVATE_KEY is missing");
}
export default new (class extends BaseController {
    constructor() {
        super({ User });
    }
    async register(req, res) {
        let user = await this.models.User.findOne({
            where: {
                email: req.body.email,
            },
        });
        if (user) {
            return this.response({
                res,
                status: "failed",
                message: "email already exist",
                code: 400,
            });
        }
        const userdata = {
            username: req.body.username,
            email: req.body.email,
            password: req.body.password,
        };
        user = await this.models.User.build(userdata);
        await user.save();
        const token = jwt.sign({ id: user.id }, jwtKey, {
            expiresIn: "10d",
        });
        this.response({
            res,
            message: "registered",
            data: {
                user: _.pick(user, ["id", "username", "email"]),
                token,
            },
        });
    }
    async login(req, res) {
        const user = await this.models.User.findOne({
            where: {
                email: req.body.email,
            },
        });
        if (!user) {
            return this.response({
                res,
                status: "failed",
                message: "user not found",
                code: 404,
            });
        }
        const isValid = await bcrypt.compare(req.body.password, user.password);
        if (!isValid) {
            return this.response({
                res,
                status: "failed",
                code: 400,
                message: "invalid email or password",
            });
        }
        const token = jwt.sign({ id: user.id }, jwtKey, {
            expiresIn: "10d",
        });
        this.response({
            res,
            message: "log in successful",
            data: {
                user: _.pick(user, ["id", "email", "username"]),
                token,
            },
        });
    }
})();
//# sourceMappingURL=auth.controller.js.map