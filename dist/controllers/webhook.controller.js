import BaseController from "./base.controller.js";
import EndpointModel from "../models/endpoint.model.js";
import WebhookModel from "../models/webhook.model.js";
import User from "../models/user.model.js";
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
            return this.response({
                res,
                code: 404,
                status: "failed",
                message: "endpoint not found",
            });
        }
        const reqData = {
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
//# sourceMappingURL=webhook.controller.js.map