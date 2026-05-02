const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      trim: true
    },
    productName: {
      type: String,
      required: true,
      trim: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    image: {
      type: String,
      default: ""
    },
    quantity: {
      type: Number,
      default: 1,
      min: 1
    }
  },
  {
    timestamps: true 
  }
);

module.exports = mongoose.model("Cart", cartSchema);