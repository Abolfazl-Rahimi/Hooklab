import { Model, DataTypes, UUIDV4, Optional } from "sequelize";
import db from "../config/database.js";

interface WebhookAttributes {
  id: string;
  endpointId: string;
  method: string;
  headers: object;
  query: object;
  body: string;
  receivedAt: Date;
}

interface WebhookCreationAttributes extends Optional<
  WebhookAttributes,
  "receivedAt" | "id"
> {}

interface WebhookInstance
  extends
    Model<WebhookAttributes, WebhookCreationAttributes>,
    WebhookAttributes {}
const WebhookRequest = db.define<WebhookInstance>("WebhookRequest", {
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
