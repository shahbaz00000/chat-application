import express from "express";
import { sendOTP, verifyOTP } from "../controllers/authController.js";
import rateLimiter from "../middlewares/rateLimiter.js";

const router = express.Router();

// POST /api/auth/send-otp
router.post("/send-otp", rateLimiter, sendOTP);

// POST /api/auth/verify-otp
router.post("/verify-otp", verifyOTP);

export default router;