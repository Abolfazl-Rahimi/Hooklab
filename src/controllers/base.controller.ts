import type { Response, Request, NextFunction } from "express";
import { Model, ModelStatic } from "sequelize";
import autobind from "auto-bind"
type ControllerModels = {
  User?: ModelStatic<Model>;
  Endpoint?: ModelStatic<Model>;
  WebhookRequest?: ModelStatic<Model>;
};
import { validationResult } from "express-validator";

export default class Controller<Tmodel extends Object> {
  constructor(protected models: Tmodel) {
    autobind(this)
  }
  validationBody(req: Request, res: Response) {
    const result = validationResult(req);
    if (!result.isEmpty()) {
      const errors = result.array();
      const messages: string[] = [];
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
  validate(req: Request, res: Response, next: NextFunction,) {
    if (!this.validationBody(req, res)) {
      return;
    }
    next();
  }
  protected response({
    res,
    message = "",
    status = "successful",
    data = {},
    code = 200,
  }: {
    res: Response;
    message?: string;
    status?: string;
    data?: object;
    code?: number;
  }) {
    res.status(code).json({
      status,
      code,
      message,
      data,
    });
  }
}
