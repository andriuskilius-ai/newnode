import express from "express";
import carsRounter from "./src/router/cars.js";
const app = express();

app.use(express.json());

app.use(carsRounter);

app.use((req, res) => {
  res.status(404).json({ messege: "neegzistuoja" });
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
