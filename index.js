const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

let products = [];

app.get("/", (req, res) => {
  res.json({ message: "Backend assessment server is running" });
});

app.get("/products", (req, res) => {
  res.status(200).json(products);
});

app.post("/products", (req, res) => {
  const { name, price, quantity } = req.body;

  if (!name || price === undefined) {
    return res.status(400).json({
      message: "Name and price are required",
    });
  }

  const newProduct = {
    id: String(Date.now()),
    name,
    price,
    quantity: quantity || 1,
  };

  products.push(newProduct);

  res.status(201).json(newProduct);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
