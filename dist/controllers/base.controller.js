import autobind from "auto-bind";
import { validationResult } from "express-validator";
export default class Controller {
    models;
    constructor(models) {
        this.models = models;
        autobind(this);
    }
    validationBody(req, res) {
        const result = validationResult(req);
        if (!result.isEmpty()) {
            const errors = result.array();
            const messages = [];
            errors.forEach((err) => {
                messages.push(err.msg);
            });
            res.status(400).json({
                status: "failed",
                message: "validation error",
                data: messages,
            });
            return false;
        }
        return true;
    }
    validate(req, res, next) {
        if (!this.validationBody(req, res)) {
            return;
        }
        next();
    }
    response({ res, message = "", status = "successful", data = {}, code = 200, }) {
        res.status(code).json({
            status,
            code,
            message,
            data,
        });
    }
}
//# sourceMappingURL=base.controller.js.map