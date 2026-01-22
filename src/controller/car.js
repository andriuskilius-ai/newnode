let cars = [
  { id: "a1", model: "BMW X5", year: "2019" },
  { id: "b2", model: "Audi A4", year: "2020" },
  { id: "c3", model: "Mercedes C-Class", year: "2018" },
  { id: "d4", model: "Tesla Model 3", year: "2021" },
  { id: "e5", model: "Toyota Corolla", year: "2017" },
  { id: "f6", model: "Honda Civic", year: "2022" },
  { id: "g7", model: "Ford Mustang", year: "2016" },
  { id: "h8", model: "Chevrolet Camaro", year: "2019" },
  { id: "i9", model: "Nissan Altima", year: "2020" },
  { id: "j10", model: "Hyundai Elantra", year: "2023" },
];

export const getAllCars = (req, res) => {
  res.json({ cars: cars });
};

export const getCarByID = (req, res) => {
  const id = req.params.id;
  const car = cars.find((c) => {
    return c.id === id;
  });
  return res.json({ car: car });
};

export const insertCar = (req, res) => {
  const car = req.body;
  cars.push(car);

  return res.status(201).json({ car: car });
};

export const updateCarById = (req, res) => {
  const id = req.params.id;

  const updateData = req.body;
  console.log("updateData", updateData);

  console.log("id", id);

  const idx = cars.findIndex((c) => {
    return c.id === id;
  });
  cars[idx] = { ...cars[idx], ...updateData };

  return res.status(200).json({ car: cars[idx] });
};

export const deleteCarById = (req, res) => {
  const id = req.params.id;

  const deletedCar = cars.find((c) => {
    return c.id === id;
  });

  const remainingCars = cars.filter((c) => {
    return c.id !== id;
  });

  cars = remainingCars;

  return res.status(200).json({ car: deletedCar });
};
