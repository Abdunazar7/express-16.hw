import mongoose from "mongoose";

const phoneSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  brand_id: { type: mongoose.Schema.Types.ObjectId, ref: "Brand", required: true },
  model_id: { type: mongoose.Schema.Types.ObjectId, ref: "Model", required: true },
  color: { type: String, enum: ["black", "white", "blue", "red"], required: true },
  display: { type: Number },
  ram: { type: String },
  memory: { type: String }
});

export default mongoose.model("Phone", phoneSchema);
