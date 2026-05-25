const dotenv = require('dotenv');
dotenv.config();

// External modules
const express = require('express');
const app = express();
const cors = require('cors');
const mongoose = require('mongoose');
const redisClient = require("./config/redis.js");      // ← Redis import
const transporter = require("./config/mailer.js");     // ← Mailer import

// Internal  modules
// const authRoutes = require("./routes/authRoutes.js"); // ← Auth routes import



// middleware
app.use(express.json());
app.use(cors());

// test route
app.get("/test",(req,res)=>{
    res.send("Hello World");
});

// test nodemailer
app.get("/send-test-email", async (req, res) => {
  try {
    await transporter.sendMail({
      from: `"Chat App" <${process.env.EMAIL_USER}>`,
      to: "kmdshahbaz98@gmail.com",
      subject: "Test Email from Chat App",
      html: `
        <h2>Hello from Chat App</h2>
        <p>This is a test email to verify our mailing setup.</p>
      `
    });
    res.status(200).json({ message: "Test email sent successfully!" });
  } catch (error) {
    console.error("Error sending test email:", error);
    res.status(500).json({ message: "Failed to send test email." });
  }
});

// server setup
const PORT = process.env.PORT || 5000;
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})
