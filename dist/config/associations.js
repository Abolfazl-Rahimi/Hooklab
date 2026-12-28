import User from "../models/user.model.js";
import Endpoint from "../models/endpoint.model.js";
import WebhookRequest from "../models/webhook.model.js";
export default function setupassociation() {
    User.hasMany(Endpoint, {
        foreignKey: "userId",
        onDelete: "CASCADE",
    });
    Endpoint.belongsTo(User, {
        foreignKey: "userId",
    });
    Endpoint.hasMany(WebhookRequest, {
        foreignKey: "endpointId",
        onDelete: "CASCADE",
    });
    WebhookRequest.belongsTo(Endpoint, {
        foreignKey: "endpointId",
    });
}
//# sourceMappingURL=associations.js.map