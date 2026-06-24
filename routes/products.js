import express from "express";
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
  const result = await client.query("SELECT * FROM products ORDER BY id ASC;");
  await res.send(result.rows);
})

router.get("/:id", async (req, res) => {
  const { id } = req.params;
  const result = await client.query(`SELECT * FROM products WHERE id = ${id};`);
  await res.send(result.rows);
})

router.post("/", async (req, res) => {
  const { product_name, description, price, SKU } = req.body;
  if (product_name == undefined || description == undefined || price == undefined || SKU == undefined) {
    return res.status(400).send("Data must be corrected!");
  }
  try {
    await client.query(`INSERT INTO products (product_name, description, price, SKU) VALUES 
    ('${product_name}', '${description}', ${price}, ${SKU}); `);
    res.send(`Product ${product_name} has been successfully added to the database`);
  } catch (error) {
    console.error(error);
    res.status(500).send("An error occurred while saving the product.");
  }
})

router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await client.query(`DELETE FROM products VALUE WHERE id = ${id}`);
    res.send(`Product with id ${id} has been successfully deleted`);
  } catch (error) {
    console.log(error);
    res.status(500).send(`An error occured while trying to delete product with id ${id}`);
  }
})

router.patch("/:id", async (req, res) => {
  let { id } = req.params;
  id = Number(id);
  let infoAboutProduct = await client.query(`SELECT * FROM products WHERE id = ${id};`);
  if (infoAboutProduct.rows == "") {
    return res.status(404).send("No such product in database!");
  }
  const { product_name, description, price, SKU } = req.body;

  let requestString = "UPDATE products SET ";

  if (product_name) requestString += `product_name = '${product_name}',`;
  if (description) requestString += `description = '${description}',`;
  if (price) requestString += `price = ${price},`;
  if (SKU) requestString += `SKU = ${SKU},`;

  let lastComma = requestString.lastIndexOf(",");
  requestString += ` WHERE id = ${id};`;
  let query = replaceAt(requestString, lastComma, "");

  try {
    await client.query(query); 
    res.send(`Product with id ${id} has been updated`);
  } catch (error) {
    console.log(error);
    res.status(500).send(`An error occured while trying to update product with id ${id}`);
  }
})

export default router;