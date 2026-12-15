import type { Response } from "express";
export default class Controller {
  constructor() {}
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
    data?: unknown;
    code?: number;
  }) {
    res.status(code).json({
        code,
        message,
        data,
    })
  }
}
