import express from "express";
import { createBrand, getBrands, getBrand, updateBrand, deleteBrand } from "../controllers/brandController.js";

const router = express.Router();

router.post("/", createBrand);
router.get("/", getBrands);
router.get("/:id", getBrand);
router.patch("/:id", updateBrand);
router.delete("/:id", deleteBrand);

export default router;
