import express from "express";
import { validateId } from "../middleware/validateId.js";
import {
  getArticles,
  getArticleBySlug,
  createArticle,
  updateArticle,
  deleteArticle,
} from "../controllers/articleController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
router.param("id", validateId);

router.get("/", getArticles);
router.get("/:slug", getArticleBySlug);
router.post("/", protect, createArticle);
router.put("/:id", protect, updateArticle);
router.delete("/:id", protect, deleteArticle);

export default router;
