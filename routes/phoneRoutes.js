import express from "express";
import { createPhone, getPhones, getPhone, updatePhone, deletePhone } from "../controllers/phoneController.js";

const router = express.Router();

router.post("/", createPhone);
router.get("/", getPhones);
router.get("/:id", getPhone);
router.patch("/:id", updatePhone);
router.delete("/:id", deletePhone);

export default router;
