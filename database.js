import pg from "pg";
const { Client } = pg;

//your main database configuration file
const client = new Client({
  user: "postgres",
  password: "0302",
  host: "127.0.0.1",
  port: 5432,
  database: "postgres",
});

await client.connect();
export default client;