import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database";

class CartItem extends Model {
  declare id: number;
  declare cartId: number;
  declare productId: number;
}

CartItem.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    cartId: { type: DataTypes.INTEGER, allowNull: false },
    productId: { type: DataTypes.INTEGER, allowNull: false }
  },
  { sequelize, tableName: "cart_items", timestamps: false }
);

export default CartItem;
