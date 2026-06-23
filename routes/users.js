import express from "express";
import {v4 as uuidv4} from "uuid";
import { Client } from "pg";

//enter your name, password and database, you can last
//other things as they are, or change if you want
const client = await new Client({
  user: "postgres",
  password: "your password",
  host: "127.0.0.1",
  port: 5432,
  database: "postgres",
});

await client.connect();
const router = express.Router();

router.get("/", async (req, res) => {
  const result = await client.query("SELECT * FROM users ORDER BY id ASC;");
  await res.send(result.rows);
})

router.post("/", async (req, res) => {
  const {name, last_name, age} = req.body;
  await client.query(`INSERT INTO users (name, last_name, age) VALUES ('${name}','${last_name}',${age})`);
  res.send(`User ${name} has been successfully added to the database!`);
})

router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  await client.query(`DELETE FROM users VALUE WHERE id = ${id}`);
  res.send(`User with id ${id} has been successfully deleted!`);
})

router.get("/:id", async (req, res) => {
  const { id } = req.params;
  const result = await client.query(`SELECT * FROM users WHERE id = ${id};`);
  await res.send(result.rows);
})

router.patch("/:id", async (req, res) => {
  const {id} = req.params;
  const {name, last_name, age} = req.body;

  if (name) await client.query(`UPDATE users SET name = '${name}' WHERE id = ${id};`);
  if (last_name) await client.query(`UPDATE users SET last_name = '${last_name}' WHERE id = ${id};`);
  if (age) await client.query(`UPDATE users SET age = '${age}' WHERE id = ${id};`);

  res.send(`User with id ${id} has been successfully updated!`);
})

export default router;