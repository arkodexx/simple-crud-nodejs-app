import express from "express";
import {v4 as uuidv4} from "uuid";
import usersRoutes from "./routes/users.js";
import bodyParser from "body-parser";

const PORT = 5050;
const app = express();

app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send("Hello World! From my server");
})

app.use("/users", usersRoutes);

app.listen(PORT, ()=> console.log(`App is created on port: http://localhost${PORT}`));
