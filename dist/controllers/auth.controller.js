import BaseController from "./base.controller.js";
import User from "../models/user.model.js";
import _ from "lodash";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
dotenv.config();
const jwtKey = process.env.JWT_SECRET_KEY;
if (!jwtKey) {
    throw new Error("JWT_SECRET_KEY is missing");
}
import AppError from "../utils/app-error.js";
import { Op } from "sequelize";
export default new (class extends BaseController {
    constructor() {
        super({ User });
    }
    async register(req, res) {
        const existingUser = await this.models.User.findOne({
            where: {
                [Op.or]: [{ email: req.body.email }, { username: req.body.username }],
            },
        });
        if (existingUser) {
            if (existingUser.email === req.body.email) {
                throw new AppError("email already exists", 409);
            }
            throw new AppError("username already exists", 409);
        }
        const userdata = {
            username: req.body.username,
            email: req.body.email,
            password: req.body.password,
        };
        const user = await this.models.User.build(userdata);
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
            throw new AppError("invalid email or password", 401);
        }
        const isValid = await bcrypt.compare(req.body.password, user.password);
        if (!isValid) {
            throw new AppError("invalid email or password", 401);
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