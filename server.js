const express = require("express");
const Razorpay = require("razorpay");
const bodyParser = require("body-parser");
const crypto = require("crypto");

const app = express();
app.use(bodyParser.json());

// ✅ Replace with your Razorpay keys
const razorpay = new Razorpay({
  key_id: "rzp_test_R5whEcNwBmYRhA",
  key_secret: "YOUR_SECRET_KEY"
});

// Create order API
app.post("/create-order", async (req, res) => {
  try {
    const { amount } = req.body; // amount in paise
    const options = {
      amount: amount,
      currency: "INR",
      receipt: "receipt_" + Date.now()
    };
    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (err) {
    res.status(500).send(err);
  }
});

// Verify payment API
app.post("/verify", (req, res) => {
  const { order_id, payment_id, signature } = req.body;
  const hmac = crypto.createHmac("sha256", razorpay.key_secret);
  hmac.update(order_id + "|" + payment_id);
  const generatedSignature = hmac.digest("hex");

  if (generatedSignature === signature) {
    res.send({ status: "success" });
  } else {
    res.send({ status: "failed" });
  }
});

// Start server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
