import sequelize from "../config/database";
import Product from "./product";
import Cart from "./cart";
import CartItem from "./cartItem";

Product.hasMany(CartItem, { foreignKey: "productId", sourceKey: "id" });
CartItem.belongsTo(Product, { foreignKey: "productId" });

Cart.hasMany(CartItem, { foreignKey: "cartId", sourceKey: "id" });
CartItem.belongsTo(Cart, { foreignKey: "cartId" });

export { sequelize, Product, Cart, CartItem };
export default { sequelize, Product, Cart, CartItem };
