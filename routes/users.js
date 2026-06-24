import express from "express";
import {v4 as uuidv4} from "uuid";
import client from "../database.js";

const router = express.Router();

//function for replacing some symbols
function replaceAt(str, index, newSymbol) {
    // If the index is out of bounds, return the original string
    if (index < 0 || index >= str.length) {
        return str; 
    }
    return str.slice(0, index) + newSymbol + str.slice(index + 1);
}

router.get("/", async (req, res) => {
  const result = await client.query("SELECT * FROM users ORDER BY id ASC;");
  await res.send(result.rows);
})

router.post("/", async (req, res) => {
  const {name, last_name, age} = req.body;
  try {
    await client.query(`INSERT INTO users (name, last_name, age) VALUES
    ('${name}','${last_name}',${age})`);

    res.send(`User ${name} has been successfully added to the database`);
  } catch (error) {
    console.log(error);
    res.status(500).send("An error occurred while saving the user");
  }
})

router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await client.query(`DELETE FROM users VALUE WHERE id = ${id};`);
    res.send(`User with id ${id} has been successfully deleted`);
  } catch (error) {
    console.log(error);
    res.status(500).send(`An error occured while trying to delete user with id ${id}`);
  }
})

router.get("/:id", async (req, res) => {
  const { id } = req.params;
  const result = await client.query(`SELECT * FROM users WHERE id = ${id};`);
  await res.send(result.rows);
})

router.patch("/:id", async (req, res) => {
  let {id} = req.params;
  id = number(id);
  let infoAboutUser = await client.query(`SELECT * FROM users WHERE id = ${id};`);
  if (infoAboutUser.rows.length === 0) {
    return res.status(404).send("No such user in database!");
  }
  const {name, last_name, age} = req.body;

  let requestString = "UPDATE users SET ";

  if (name) requestString += `name = '${name}',`;
  if (last_name) requestString += `last_name = '${last_name}',`;
  if (age) requestString += `age = ${age},`;
  let lastComma = requestString.lastIndexOf(",");
  requestString += ` WHERE id = ${id};`;
  let query = replaceAt(requestString, lastComma, "");
  
  try{
    await client.query(query);
    res.send(`User with id ${id} has been successfully updated`);
  } catch (error) {
    console.log(error);
    res.status(500).send(`An error occured while trying to update user with id ${id}`);
  }
})

export default router;