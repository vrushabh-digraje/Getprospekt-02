import express from "express";
import { validateId } from "../middleware/validateId.js";
import {
  getResources,
  getResourceById,
  createResource,
  updateResource,
  deleteResource,
  recordDownload,
} from "../controllers/resourceController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
router.param("id", validateId);

router.get("/", getResources);
router.get("/:id", getResourceById);
router.post("/:id/download", recordDownload); // Public counter
router.post("/", protect, createResource);
router.put("/:id", protect, updateResource);
router.delete("/:id", protect, deleteResource);

export default router;
