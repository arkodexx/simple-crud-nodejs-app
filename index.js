import express from "express";
import {v4 as uuidv4} from "uuid";
import customerRoutes from "./routes/customers.js";
import bodyParser from "body-parser";

const PORT = 5050;
const app = express();

app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send("Hello World! From my server");
})

app.use("/customers", customerRoutes);

app.listen(PORT, ()=> console.log(`App is created on port: http://localhost${PORT}`));
