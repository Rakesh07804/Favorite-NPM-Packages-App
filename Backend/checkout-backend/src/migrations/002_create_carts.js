exports.up = async function (knex) {
    await knex.schema.createTable("carts", (table) => {
      table.increments("id").primary();
    });
  
    // create default cart id=1
    await knex("carts").insert({ id: 1 });
  };
  
  exports.down = async function (knex) {
    await knex.schema.dropTableIfExists("carts");
  };
  