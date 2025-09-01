exports.up = async function (knex) {
    await knex.schema.createTable("cart_items", (table) => {
      table.increments("id").primary();
      table.integer("cartId").notNullable().references("id").inTable("carts").onDelete("CASCADE");
      table.integer("productId").notNullable().references("id").inTable("products");
    });
  };
  
  exports.down = async function (knex) {
    await knex.schema.dropTableIfExists("cart_items");
  };
  