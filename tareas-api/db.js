const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "API_Deber",
  password: "Reroling",
  port: 5432,
});

module.exports = pool;