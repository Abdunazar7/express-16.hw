import OrderDetail from "../models/OrderDetail.js";

export const createOrderDetail = async (req, res) => {
  try {
    const orderDetail = new OrderDetail(req.body);
    await orderDetail.save();
    res.status(201).json(orderDetail);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getOrderDetails = async (req, res) => {
  const orderDetails = await OrderDetail.find()
    .populate("order_id")
    .populate("phone_id");
  res.json(orderDetails);
};

export const getOrderDetail = async (req, res) => {
  try {
    const orderDetail = await OrderDetail.findById(req.params.id)
      .populate("order_id")
      .populate("phone_id");
    if (!orderDetail) return res.status(404).json({ error: "Order detail not found" });
    res.json(orderDetail);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateOrderDetail = async (req, res) => {
  try {
    const orderDetail = await OrderDetail.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!orderDetail) return res.status(404).json({ error: "Order detail not found" });
    res.json(orderDetail);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteOrderDetail = async (req, res) => {
  try {
    const orderDetail = await OrderDetail.findByIdAndDelete(req.params.id);
    if (!orderDetail) return res.status(404).json({ error: "Order detail not found" });
    res.json({ message: "Order detail deleted successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
