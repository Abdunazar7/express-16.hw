import express from "express";
import { createModel, getModels, getModel, updateModel, deleteModel } from "../controllers/modelController.js";

const router = express.Router();

router.post("/", createModel);
router.get("/", getModels);
router.get("/:id", getModel);
router.patch("/:id", updateModel);
router.delete("/:id", deleteModel);

export default router;
