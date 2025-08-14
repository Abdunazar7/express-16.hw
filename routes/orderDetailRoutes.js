import express from "express";
import { 
  createOrderDetail, 
  getOrderDetails, 
  getOrderDetail, 
  updateOrderDetail, 
  deleteOrderDetail 
} from "../controllers/orderDetailController.js";

const router = express.Router();

router.post("/", createOrderDetail);
router.get("/", getOrderDetails);
router.get("/:id", getOrderDetail);
router.patch("/:id", updateOrderDetail);
router.delete("/:id", deleteOrderDetail);

export default router;
