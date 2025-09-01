exports.up = async function (knex) {
    await knex.schema.createTable("products", (table) => {
      table.increments("id").primary();
      table.string("name").notNullable().unique();
      table.integer("price").notNullable();
    });
  
    // seed
    await knex("products").insert([
      { name: "A", price: 30 },
      { name: "B", price: 20 },
      { name: "C", price: 50 },
      { name: "D", price: 15 }
    ]);
  };
  
  exports.down = async function (knex) {
    await knex.schema.dropTableIfExists("products");
  };
  