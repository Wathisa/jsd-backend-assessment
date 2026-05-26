const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

let products = [
  {
    id: "1",
    name: "Tote Bag",
    price: 250,
    quantity: 5,
  },
  {
    id: "2",
    name: "Ceramic Mug",
    price: 180,
    quantity: 8,
  },
  {
    id: "3",
    name: "Notebook Set",
    price: 120,
    quantity: 10,
  },
  {
    id: "4",
    name: "Desk Plant",
    price: 150,
    quantity: 6,
  },
];

app.get("/", (req, res) => {
  res.json({ message: "Backend assessment server is running" });
});

app.get("/products", (req, res) => {
  const { name } = req.query;

  if (name) {
    const filteredProducts = products.filter((product) =>
      product.name.toLowerCase().includes(name.toLowerCase()),
    );

    return res.status(200).json(filteredProducts);
  }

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

app.get("/products/:id", (req, res) => {
  const { id } = req.params;

  const product = products.find((product) => product.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.status(200).json(product);
});

app.patch("/products/:id", (req, res) => {
  const { id } = req.params;
  const { name, price, quantity } = req.body;

  const product = products.find((product) => product.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  if (name !== undefined) product.name = name;
  if (price !== undefined) product.price = price;
  if (quantity !== undefined) product.quantity = quantity;

  res.status(200).json(product);
});

app.delete("/products/:id", (req, res) => {
  const { id } = req.params;

  const productIndex = products.findIndex((product) => product.id === id);

  if (productIndex === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  products.splice(productIndex, 1);

  res.status(200).json({ message: "Product deleted successfully" });
});

app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    message: "Something went wrong on the server",
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
