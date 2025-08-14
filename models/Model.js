import mongoose from "mongoose";

const modelSchema = new mongoose.Schema({
  brand_id: { type: mongoose.Schema.Types.ObjectId, ref: "Brand", required: true },
  name: { type: String, required: true }
});

export default mongoose.model("Model", modelSchema);
