import BaseController from "./base.controller.js";
import UserModel from "../models/user.model.js";
import EndpointModel from "../models/endpoint.model.js";
import WebhookModel from "../models/webhook.model.js";
import User from "../models/user.model.js";
import { Request, Response } from "express";
import type { CreateWebhookRequest } from "../interfaces/webhook.interface.js";

export default new (class extends BaseController<{
  User: typeof UserModel;
  Endpoint: typeof EndpointModel;
  Webhook: typeof WebhookModel;
}> {
  constructor() {
    super({ User, Endpoint: EndpointModel, Webhook: WebhookModel });
  }
  async receive(req: Request, res: Response) {
    const endpoint = await this.models.Endpoint.findOne({
      where: {
        identifier: req.params.identifier,
      },
    });
    if (!endpoint) {
      return this.response({
        res,
        code: 404,
        status: "failed",
        message: "endpoint not found",
      });
    }

    const reqData: CreateWebhookRequest = {
      endpointId: endpoint.id,
      method: req.method,
      headers: req.headers,
      query: req.query,
      body: JSON.stringify(req.body),
    };
    await this.models.Webhook.create(reqData);

    return this.response({
      res,
      message: "request saved",
    });
  }
})();
