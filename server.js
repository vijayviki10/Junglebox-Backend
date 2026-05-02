const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Cart = require("./models/Cart");
require("dotenv").config({ path: "./config/config.env" });

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose
  .connect("mongodb://localhost:27017/jungle_box")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Root route
app.get("/", (req, res) => {
  res.send("Server is running");
});

app.post("/api/cart/add", async (req, res) => {
  try {
    const { userId, productName, price, image } = req.body;

    if (!userId || !productName || !price) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    let item = await Cart.findOne({ userId, productName });

    if (item) {
      item.quantity += 1;
      await item.save();
    } else {
      item = new Cart({ userId, productName, price, image });
      await item.save();
    }

    res.json({ message: "Added to cart", item });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


app.get("/api/cart/:userId", async (req, res) => {
  try {
    const items = await Cart.find({ userId: req.params.userId });
    res.json(items);} catch (error) {res.status(500).json({ error: error.message });}
});


app.delete("/api/cart/remove/:id", async (req, res) => {
  try {
    await Cart.findByIdAndDelete(req.params.id);
     res.json({ message: "Item removed" });} catch (error) {res.status(500).json({ error: error.message });}
});

app.listen(5000, () => {console.log("Server running on port 5000");});