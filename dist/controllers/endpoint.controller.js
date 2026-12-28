import BaseController from "./base.controller.js";
import User from "../models/user.model.js";
import Endpoint from "../models/endpoint.model.js";
import Webhook from "../models/webhook.model.js";
import _ from "lodash";
import "dotenv/config";
export default new (class extends BaseController {
    constructor() {
        super({ User, Endpoint, Webhook });
    }
    async create(req, res) {
        const endpointName = req.body.name;
        if (!endpointName) {
            return this.response({
                res,
                code: 400,
                status: "failed",
                message: "you must give your endpoint a name",
            });
        }
        const endpoint = {
            name: endpointName,
            userId: req.user.id,
        };
        const createdEndpoint = await this.models.Endpoint.create(endpoint);
        this.response({
            res,
            message: "endpoint succesfully created",
            data: {
                endpoint: _.pick(createdEndpoint, ["name", "identifier"]),
            },
        });
    }
    async delete(req, res) {
        const endpoint = await this.models.Endpoint.findOne({
            where: {
                id: req.params.id,
                userId: req.user.id,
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
        await endpoint.destroy();
        return this.response({
            res,
            message: "endpoint successfully deleted",
        });
    }
    async getRequests(req, res) {
        const endpoint = await this.models.Endpoint.findOne({
            where: {
                id: req.params.id,
                userId: req.user.id,
            },
        });
        if (!endpoint) {
            return this.response({
                res,
                status: "failed",
                code: 404,
                message: "endpoint not found",
            });
        }
        const parsedLimit = Number(req.query.limit);
        const limit = req.query.limit === undefined
            ? 20
            : Number.isInteger(parsedLimit)
                ? Math.min(Math.max(parsedLimit, 1), 100)
                : 20;
        const parsedOffset = Number(req.query.offset);
        const offset = req.query.offset === undefined
            ? 0
            : Number.isInteger(parsedOffset) && parsedOffset >= 0
                ? parsedOffset
                : 0;
        const requests = await this.models.Webhook.findAll({
            where: {
                endpointId: endpoint.id,
            },
            limit,
            offset,
            order: [["receivedAt", "DESC"]],
        });
        return this.response({
            res,
            message: "successfully found!",
            data: { count: requests.length, requests },
        });
    }
})();
//# sourceMappingURL=endpoint.controller.js.map