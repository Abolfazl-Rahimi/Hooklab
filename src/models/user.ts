import db from "../config/database.js";
import { DataTypes, UUIDV4, Model } from "sequelize";
import bcrypt from "bcrypt";
interface UserAttributes {
  username: string;
  id: string;
  email: string;
  password: string;
}
interface UserInstance extends Model<UserAttributes>, UserAttributes {}
const User = db.define<UserInstance>(
  "User",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: UUIDV4,
      primaryKey: true,
    },
    username: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    hooks: {
      beforeSave: async (user) => {
        if (user.changed("password")) {
          user.password = await bcrypt.hash(user.password, 10);
        }
      },
    },
  },
);

export default User;
