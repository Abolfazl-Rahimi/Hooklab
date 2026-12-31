import BaseController from "./base.controller.js";
import EndpointModel from "../models/endpoint.model.js";
import WebhookModel from "../models/webhook.model.js";
import User from "../models/user.model.js";
import AppError from "../utils/app-error.js";
export default new (class extends BaseController {
    constructor() {
        super({ User, Endpoint: EndpointModel, Webhook: WebhookModel });
    }
    async receive(req, res) {
        const endpoint = await this.models.Endpoint.findOne({
            where: {
                identifier: req.params.identifier,
            },
        });
        if (!endpoint) {
            throw new AppError("endpoint not found", 404);
        }
        const reqData = {
            endpointId: endpoint.id,
            method: req.method,
            headers: req.headers,
            query: req.query,
            body: JSON.stringify(req.body ?? null),
        };
        await this.models.Webhook.create(reqData);
        return this.response({
            res,
            message: "request saved",
        });
    }
})();
//# sourceMappingURL=webhook.controller.js.map