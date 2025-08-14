import mongoose from "mongoose";

const orderDetailSchema = new mongoose.Schema({
  order_id: { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true },
  phone_id: { type: mongoose.Schema.Types.ObjectId, ref: "Phone", required: true },
  quantity: { type: Number, required: true }
});

export default mongoose.model("OrderDetail", orderDetailSchema);
