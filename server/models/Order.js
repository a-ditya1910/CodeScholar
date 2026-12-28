const mongoose = require("mongoose");

// what the user actually paid for, saved when the razorpay order is created
const orderSchema = new mongoose.Schema({
  razorpayOrderId: { type: String, required: true, unique: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  courses: [{ type: mongoose.Schema.Types.ObjectId, ref: "Course" }],
  amount: { type: Number, required: true },
  status: { type: String, enum: ["created", "paid"], default: "created" },
  razorpayPaymentId: { type: String },
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);
