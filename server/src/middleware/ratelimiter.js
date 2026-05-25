import redisClient from "../config/redis.js";

const rateLimiter = async (req, res, next) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email required" });
  }

  const key = `otp_limit:${email}`;
  const maxAttempts = 3;
  const windowSeconds = 60 * 10; // 10 minutes

  const attempts = await redisClient.get(key);

  if (attempts && parseInt(attempts) >= maxAttempts) {
    return res.status(429).json({
      message: "Too many OTP requests. Please wait 10 minutes.",
    });
  }

  if (!attempts) {
    // First request — set key with expiry
    await redisClient.set(key, 1, { EX: windowSeconds });
  } else {
    // Increment attempts
    await redisClient.incr(key);
  }

  next();
};

export default rateLimiter;