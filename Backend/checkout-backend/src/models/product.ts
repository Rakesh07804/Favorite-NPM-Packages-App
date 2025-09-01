import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database";

class Product extends Model {
  declare id: number;
  declare name: string;
  declare price: number;
}

Product.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false, unique: true },
    price: { type: DataTypes.INTEGER, allowNull: false }
  },
  { sequelize, tableName: "products", timestamps: false }
);

export default Product;
