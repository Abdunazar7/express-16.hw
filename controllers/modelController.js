import Model from "../models/Model.js";

export const createModel = async (req, res) => {
  try {
    const model = new Model(req.body);
    await model.save();
    res.status(201).json(model);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getModels = async (req, res) => {
  const models = await Model.find().populate("brand_id");
  res.json(models);
};

export const getModel = async (req, res) => {
  try {
    const model = await Model.findById(req.params.id).populate("brand_id");
    if (!model) return res.status(404).json({ error: "Model not found" });
    res.json(model);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateModel = async (req, res) => {
  try {
    const model = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!model) return res.status(404).json({ error: "Model not found" });
    res.json(model);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteModel = async (req, res) => {
  try {
    const model = await Model.findByIdAndDelete(req.params.id);
    if (!model) return res.status(404).json({ error: "Model not found" });
    res.json({ message: "Model deleted successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
