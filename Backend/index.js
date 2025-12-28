const express = require("express");
const app = express();

// FETCHING DATA FROM API TO PRINT IN CONSOLE
app.get("/products", (req, res) => {
  fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(data => {
      const prices = data.map(p => p.price); // 👈 ONLY PRICE
      res.json(prices);
    })
    .catch(error =>
      res.status(500).json({ error: "Error fetching products" })
    );
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
