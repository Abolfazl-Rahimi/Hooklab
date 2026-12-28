import { DataTypes, UUIDV4 } from "sequelize";
import db from "../config/database.js";
const WebhookRequest = db.define("WebhookRequest", {
    id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: UUIDV4,
    },
    endpointId: {
        type: DataTypes.UUID,
        allowNull: false,
    },
    method: {
        type: DataTypes.STRING(10),
        allowNull: false,
    },
    headers: {
        type: DataTypes.JSON,
        allowNull: false,
    },
    query: {
        type: DataTypes.JSON,
        allowNull: false,
    },
    body: {
        type: DataTypes.TEXT("long"),
        allowNull: true,
    },
    receivedAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
});
export default WebhookRequest;
//# sourceMappingURL=webhook.model.js.map