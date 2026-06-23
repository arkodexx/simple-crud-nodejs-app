import { Client } from "pg";

// enter your username, password and database, you could
// also change host and port if you want
const client = await new Client({
    user: "postgres",
    password: "your password",
    host: "127.0.0.1",
    post: 5432,
    database: "postgres",
});

await client.connect();

// you can edit values which you want, just dont forget
// to change other values in other files as well
await client.query(`CREATE TABLE users (
    id          SERIAL PRIMARY KEY,
    name        varchar(80),
    last_name   varchar(80),
    age         int);
`);

await client.end();
console.log("Table users has been successfully created!");