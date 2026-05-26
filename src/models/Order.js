const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  business: {
    // type: mongoose.Schema.Types.ObjectId,
    type: String, // Store business name for simplicity
    // ref: "Business",
  },
  deliveryPartner: {
    // type: mongoose.Schema.Types.ObjectId,
    type: String, // Store delivery partner name for simplicity
    // ref: "DeliveryPartner",
  },
  items: [
    {
      product: {
        // type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        type: String, // Store product name for simplicity
      },
      quantity: {
        type: Number,
        required: true,
      },
    },
  ],
  totalPrice: {
    type: Number,
    required: true,
  },
  deliveryAddress: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Address",
  },
  status: {
    type: String,
    enum: [
      "pending",
      "confirmed",
      "preparing",
      "out for delivery",
      "delivered",
      "cancelled",
    ],
    default: "pending",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Order", OrderSchema);
