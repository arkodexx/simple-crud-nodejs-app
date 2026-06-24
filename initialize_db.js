import client from "./database.js";

await client.query(`CREATE TABLE users (
    id          SERIAL PRIMARY KEY,
    name        varchar(80),
    last_name   varchar(80),
    age         int);
`);

await client.query(`CREATE TABLE products (
    id             SERIAL PRIMARY KEY,
    product_name   varchar(80),
    description    varchar(500),
    price          int,
    SKU            int);
`);

await client.end();
console.log("Table users and products has been successfully created!");