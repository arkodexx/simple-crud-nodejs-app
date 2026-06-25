import express from "express";
import client from "../database.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const result = await client.query("SELECT * FROM users ORDER BY id ASC;");
    res.status(200).json(result.rows);
  } catch (error) {
    console.log(error);
    res.status(500).send("Database error");
  }
})

router.post("/", async (req, res) => {
  const {name, last_name, age} = req.body;

  if (name === undefined || last_name === undefined || age === undefined) {
    return res.status(400).send("Data must be corrected!");
  }
  try {
    const queryText = (`INSERT INTO users (name, last_name, age) VALUES
    ($1, $2, $3)`);
    const values = [name, last_name, age];

    await client.query(queryText, values);

    res.send(`User ${name} has been successfully added to the database`);
  } catch (error) {
    console.log(error);
    res.status(500).send("An error occurred while saving the user");
  }
})

router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).send("Invalid product id");
  }

  try {
    const result = await client.query("DELETE FROM users WHERE id = $1 RETURNING *;", [id]);
    if (result.rowCount === 0) {
      return res.status(404).send("User not found");
    }
    await client.query(`DELETE FROM users WHERE id = $1`, [id]);
    res.status(204).send(`User with id ${id} has been successfully deleted`);
  } catch (error) {
    console.log(error);
    res.status(500).send(`An error occured while trying to delete user with id ${id}`);
  }
})

router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).send("Invalid user id");
  } 
  try {
    const result = await client.query(`SELECT * FROM users WHERE id = $1`, [id]);
    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.log(error);
    res.status(500).send("Database error");
  }
})

router.patch("/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).send("Invalid product id");
  }

  let infoAboutUser = await client.query(`SELECT * FROM users WHERE id = $1`, [id]);
  if (infoAboutUser.rows.length === 0) {
    return res.status(404).send("No such user in database!");
  }
  const {name, last_name, age} = req.body;

  const fields = [];
  const values = [];
  let index = 1;

  if (name !== undefined) {
    fields.push(`name = $${index++}`);
    values.push(name);
  }
  if (last_name !== undefined) {
    fields.push(`last_name = $${index++}`);
    values.push(last_name);
  }
  if (age !==undefined) {
    fields.push(`age = $${index++}`);
    values.push(age);
  }
  values.push(id);

  if (fields.length === 0) {
    return res.status(400).send(
      "At least one field must be provided"
    );
  } 

  const query = `UPDATE users SET ${fields.join(", ")}
                 WHERE id = $${index}`;
  try{
    await client.query(query, values);
    res.status(200).send(`User with id ${id} has been successfully updated`);
  } catch (error) {
    console.log(error);
    res.status(500).send(`An error occured while trying to update user with id ${id}`);
  }
})

export default router;