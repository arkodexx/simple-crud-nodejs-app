import express from "express";
import {v4 as uuidv4} from "uuid";

const router = express.Router();

let customers = [
  {
      "first_name": "Vitaliy",
      "last_name": "Klichko",
      "age": 45,
      "city": "Kyiv",
      "id": "2d52634d-d7e3-4b19-b922-4f4451b2b0a3"
  },
  {
      "first_name": "Petro",
      "last_name": "Poroshenko",
      "age": 63,
      "city": "Kharkiv",
      "id": "767a0ac9-9339-43f1-83a0-0464e25f1be4"
  },
  {
      "first_name": "Volodymyr",
      "last_name": "Zelenskiy",
      "age": 61,
      "city": "Dnipro",
      "id": "72dd752c-3e2a-40df-8570-2faac41d01b2"
  }
];

router.get("/", (req, res) => {
  res.send(customers);
})

router.post("/", (req, res) => {
  const customer = req.body;
  customers.push({...customer, id: uuidv4()});
  res.send(`User ${customer.first_name} has been successfully added!`);
})

router.delete("/:id", (req, res) => {
  const { id } = req.params;
  customers = customers.filter((customer) => customer.id !== id);
  res.send(`Deleted user with id ${id}`);
})

router.get("/:id", (req, res) => {
  const {id} = req.params;
  let output = customers.filter((customer) => customer.id === id);
  res.send(output);
})

router.patch("/:id", (req, res) => {
  const {id} = req.params;
  const {first_name, last_name, age, city} = req.body;

  let customer = customers.find((customer) => customer.id === id);

  if (first_name) customer.first_name = first_name;
  if (last_name) customer.last_name = last_name;
  if (age) customer.age = age;
  if (city) customer.city = city;

  res.send(`Customer ${id} has been successfully updated!`);
})

export default router;
