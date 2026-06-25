import express from "express";
import client from "../database.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const result = await client.query("SELECT * FROM products ORDER BY id ASC;");
    res.status(200).json(result.rows);
  } catch (error) {
    console.log(error);
    res.status(500).send("Database error");
  }
})

router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).send("Invalid product id");
  }

  try {
    const result = await client.query(`SELECT * FROM products WHERE id = $1`, [id]);
    if (result.rows.length === 0) {
      return res.status(404).send(`No such product with id ${id}!`);
    }
    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.log(error);
    res.status(500).send("Database error");
  }
})

router.post("/", async (req, res) => {
  const { product_name, description, price, SKU } = req.body;
  if (product_name === undefined || description === undefined || price === undefined || SKU === undefined) {
    return res.status(400).send("Data must be corrected!");
  }
  try {
    const queryText = (`INSERT INTO products 
                        (product_name, description, price, SKU)
                        VALUES 
                        ($1, $2, $3, $4);`);
    const values = [product_name, description, price, SKU];

    await client.query(queryText, values);

    res.status(201).send(`Product ${product_name} has been successfully added to the database`);
  } catch (error) {
    console.error(error);
    res.status(500).send("An error occurred while saving the product.");
  }
})

router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).send("Invalid product id");
  }

  try {
    const result = await client.query("DELETE FROM products WHERE id = $1 RETURNING *;", [id]);
    if (result.rowCount === 0) {
      return res.status(404).send("Product not found");
    }
    res.sendStatus(204);
  } catch (error) {
    console.log(error);
    res.status(500).send(`An error occured while trying to delete product with id ${id}`);
  }
})

router.patch("/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).send("Invalid product id");
  }

  try{
    let infoAboutProduct = await client.query(`SELECT * FROM products WHERE id = $1`, [id]);
    if (infoAboutProduct.rows.length === 0) {
      return res.status(404).send("No such product in database!");
    }
  } catch (error) {
    console.log(error);
    res.status(500).send("Database error");
  }
  const { product_name, description, price, SKU } = req.body;

  const fields = [];
  const values = [];
  let index = 1;

  if (typeof product_name === "string") {
    fields.push(`product_name = $${index++}`);
    values.push(product_name);
  }
  if (typeof description === "string") {
    fields.push(`description = $${index++}`);
    values.push(description);
  }
  if (typeof price === "number") {
    fields.push(`price = $${index++}`);
    values.push(price);
  }
  if (typeof SKU === "number") {
    fields.push(`SKU = $${index++}`);
    values.push(SKU);
  }

  values.push(id);

  if (fields.length === 0) {
    return res.status(400).send(
      "At least one field must be provided"
    );
  }

  const query = `UPDATE products SET ${fields.join(", ")}
                 WHERE id = $${index}`;

  try {
    await client.query(query, values); 
    res.status(200).send(`Product with id ${id} has been updated`);
  } catch (error) {
    console.log(error);
    res.status(500).send(`An error occured while trying to update product with id ${id}`);
  }
})

export default router;