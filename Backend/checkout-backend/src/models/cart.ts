import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database";

class Cart extends Model {
  declare id: number;
}

Cart.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true }
  },
  { sequelize, tableName: "carts", timestamps: false }
);

export default Cart;
