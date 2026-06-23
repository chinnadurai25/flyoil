const express = require("express");
const Razorpay = require("razorpay");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());


const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

console.log("KEY ID:", process.env.RAZORPAY_KEY_ID);
console.log("SECRET KEY:", process.env.RAZORPAY_KEY_SECRET);

app.post("/create-order", async (req, res) => {
  try {
    const { amount } = req.body;
    
    const options = {
      amount: amount ? amount * 100 : 15000, // paise
      currency: "INR",
      receipt: `receipt_${Date.now()}`
    };

    const order = await razorpay.orders.create(options);
    res.json(order);
  }
  catch (error) {
    console.error("RAZORPAY ERROR:", error);
    // Send a meaningful error to the frontend
    res.status(500).json({
      error: error.error || error.message || error
    });
  }
});


app.listen(5000, () => {
  console.log("Server running 5000");
});