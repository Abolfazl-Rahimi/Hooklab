import BaseController from "./base.controller.js";
import Webhook from "../models/webhook.model.js";
import Endpoint from "../models/endpoint.model.js";
import { Op } from "sequelize";
import AppError from "../utils/app-error.js";
export default new (class extends BaseController {
    constructor() {
        super({ Endpoint, Webhook });
    }
    async getAll(req, res) {
        //method filtering
        const rawMethod = req.query.method;
        let method;
        if (rawMethod !== undefined) {
            if (typeof rawMethod !== "string") {
                throw new AppError("invalid method", 400);
            }
            method = rawMethod.toUpperCase();
            const allowedMethods = ["GET", "POST", "PUT", "PATCH", "DELETE"];
            if (!allowedMethods.includes(method)) {
                throw new AppError("unsupported method", 400);
            }
        }
        //endpoint
        //limit
        const parsedLimit = Number(req.query.limit);
        const limit = req.query.limit === undefined
            ? 20
            : Number.isInteger(parsedLimit)
                ? Math.min(Math.max(parsedLimit, 1), 100)
                : 20;
        //offset(pagination)
        const parsedOffset = Number(req.query.offset);
        const offset = req.query.offset === undefined
            ? 0
            : Number.isInteger(parsedOffset) && parsedOffset >= 0
                ? parsedOffset
                : 0;
        //finding all the endpoints
        const endpoints = await this.models.Endpoint.findAll({
            where: {
                userId: req.user.id,
            },
        });
        //getting all the endpoint ids
        const endpointIds = endpoints.map((endpoint) => endpoint.id);
        //finding all requests
        const requests = await this.models.Webhook.findAll({
            where: {
                endpointId: {
                    [Op.in]: endpointIds,
                },
                ...(method && { method }),
            },
            limit,
            offset,
            order: [["receivedAt", "DESC"]],
        });
        this.response({
            res,
            message: "successfully found",
            data: {
                count: requests.length,
                requests,
            },
        });
    }
    async getOne(req, res) {
        const request = await this.models.Webhook.findOne({
            where: {
                id: req.params.id,
            },
            include: [
                {
                    model: this.models.Endpoint,
                    where: {
                        userId: req.user.id,
                    },
                },
            ],
        });
        if (!request) {
            throw new AppError("request not found", 404);
        }
        this.response({
            res,
            message: "request has been found",
            data: {
                request,
            },
        });
    }
})();
//# sourceMappingURL=requests.controller.js.map