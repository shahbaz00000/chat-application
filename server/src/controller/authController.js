import redisClient from "../config/redis.js";
import transporter from "../config/mailer.js";
import generateOTP from "../utils/generateOTP.js";
import jwt from "jsonwebtoken";

// ─── Send OTP ───────────────────────────────────────────
export const sendOTP = async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  const otp = generateOTP();
  const otpKey = `otp:${email}`;
  const OTP_EXPIRY = 60 * 5; // 5 minutes

  try {
    // Store OTP in Redis with 5 min expiry
    await redisClient.set(otpKey, otp, { EX: OTP_EXPIRY });

    // Send OTP via Gmail
    await transporter.sendMail({
      from: `"Chat App" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your OTP Code",
      html: `
        <h2>Your OTP Code</h2>
        <p>Use this OTP to login:</p>
        <h1 style="color: #6c63ff; letter-spacing: 4px;">${otp}</h1>
        <p>This OTP is valid for <b>5 minutes</b>.</p>
        <p>If you didn't request this, ignore this email.</p>
      `,
    });

    res.status(200).json({ message: "OTP sent successfully to your email ✅" });

  } catch (error) {
    console.error("Send OTP Error:", error);
    res.status(500).json({ message: "Failed to send OTP" });
  }
};

// ─── Verify OTP ──────────────────────────────────────────
export const verifyOTP = async (req, res) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    return res.status(400).json({ message: "Email and OTP are required" });
  }

  try {
    const otpKey = `otp:${email}`;
    const storedOTP = await redisClient.get(otpKey);

    // OTP expired or not found
    if (!storedOTP) {
      return res.status(400).json({ message: "OTP expired or not found. Request a new one." });
    }

    // OTP mismatch
    if (storedOTP !== otp) {
      return res.status(400).json({ message: "Invalid OTP. Please try again." });
    }

    // OTP sahi hai — delete from Redis
    await redisClient.del(otpKey);

    // JWT token generate karo
    const token = jwt.sign(
      { email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.status(200).json({
      message: "Login successful ✅",
      token,
      user: { email },
    });

  } catch (error) {
    console.error("Verify OTP Error:", error);
    res.status(500).json({ message: "OTP verification failed" });
  }
};