const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// 📧 TRANSPORTER
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "hypersect000@gmail.com",
    pass: "xkjokldqvocllhhb"
  }
});

// 🚀 AUTO REPLY ROUTE
app.post("/message", async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.json({ success: false, msg: "Email required" });
  }

  try {
    const unique = Date.now();

    const info = await transporter.sendMail({
      // ✅ FIXED FROM FORMAT
      from: `"MriganikaAI" <hypersect000@gmail.com>`,

      to: email,

      subject: "Auto Reply - " + unique,

      // ✅ FIXED MESSAGE
      text: "Thank you for contacting us. We will get back to you shortly.",

      headers: {
        "X-Unique-ID": unique
      }
    });

    console.log("\n📩 EMAIL SENT");
    console.log("➡️ To:", email);
    console.log("📌 Subject:", "Auto Reply - " + unique);
    console.log("📨 Response:", info.response);
    console.log("📅 Time:", new Date().toLocaleString());
    console.log("────────────────────────");

    res.json({ success: true });

  } catch (err) {
    console.log("\n❌ EMAIL FAILED");
    console.log("➡️ To:", email);
    console.log("⚠️ Error:", err.message);
    console.log("────────────────────────");

    res.json({ success: false });
  }
});

// ▶️ START SERVER
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});