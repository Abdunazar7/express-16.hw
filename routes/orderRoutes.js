import express from "express";
import { 
  createOrder, 
  getOrders, 
  getOrder, 
  updateOrder, 
  deleteOrder 
} from "../controllers/orderController.js";

const router = express.Router();

router.post("/", createOrder);
router.get("/", getOrders);
router.get("/:id", getOrder);
router.patch("/:id", updateOrder);
router.delete("/:id", deleteOrder);

export default router;
