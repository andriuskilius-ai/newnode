import express from "express";
import {
  getAllCars,
  getCarByID,
  insertCar,
  updateCarById,
  deleteCarById,
} from "../controller/car.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.send("Hello World");
});

router.get("/cars", getAllCars);

router.get("/cars/:id", getCarByID);

router.post("/cars", insertCar);

router.put("/cars/:id", updateCarById);

router.delete("/cars/:id", deleteCarById);

export default router;
