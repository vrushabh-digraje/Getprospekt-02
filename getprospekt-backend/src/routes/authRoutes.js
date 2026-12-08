import express from "express";
import { login, getMe } from "../controllers/authController.js";
import { loginLimiter } from "../middleware/loginLimiter.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/login", loginLimiter, login);
router.get("/me", protect, getMe);

export default router;
