import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  customer_id: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true },
  total_price: { type: Number, required: true },
  order_date: { type: Date, default: Date.now },
  order_status: { type: String, enum: ["pending", "shipped", "delivered"], default: "pending" }
});

export default mongoose.model("Order", orderSchema);
