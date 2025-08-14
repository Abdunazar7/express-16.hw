import Phone from "../models/Phone.js";

export const createPhone = async (req, res) => {
  try {
    const phone = new Phone(req.body);
    await phone.save();
    res.status(201).json(phone);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getPhones = async (req, res) => {
  const phones = await Phone.find()
    .populate("brand_id")
    .populate("model_id");
  res.json(phones);
};

export const getPhone = async (req, res) => {
  try {
    const phone = await Phone.findById(req.params.id)
      .populate("brand_id")
      .populate("model_id");
    if (!phone) return res.status(404).json({ error: "Phone not found" });
    res.json(phone);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updatePhone = async (req, res) => {
  try {
    const phone = await Phone.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!phone) return res.status(404).json({ error: "Phone not found" });
    res.json(phone);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deletePhone = async (req, res) => {
  try {
    const phone = await Phone.findByIdAndDelete(req.params.id);
    if (!phone) return res.status(404).json({ error: "Phone not found" });
    res.json({ message: "Phone deleted successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
