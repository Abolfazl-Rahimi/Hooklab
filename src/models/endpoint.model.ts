import db from "../config/database.js";
import { Model, DataTypes, UUIDV4, Optional } from "sequelize";
import crypto from "node:crypto";

interface EndpointAttributes {
  id: string;
  name: string;
  userId: string;
  identifier: string;
}

interface EndpointCreationAttributes extends Optional<
  EndpointAttributes,
  "id" | "identifier"
> {}

interface EndpointInstance
  extends
    Model<EndpointAttributes, EndpointCreationAttributes>,
    EndpointAttributes {}

const Endpoint = db.define<EndpointInstance>("Endpoint", {
  id: {
    type: DataTypes.UUID,
    defaultValue: UUIDV4,
    primaryKey: true,
  },
  identifier: {
    type: DataTypes.STRING,
    defaultValue: () => crypto.randomBytes(15).toString("base64url"),
    allowNull: false,
    unique: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
});

export default Endpoint;
