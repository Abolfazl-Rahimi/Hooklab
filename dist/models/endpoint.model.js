import db from "../config/database.js";
import { DataTypes, UUIDV4 } from "sequelize";
import crypto from "node:crypto";
const Endpoint = db.define("Endpoint", {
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
//# sourceMappingURL=endpoint.model.js.map