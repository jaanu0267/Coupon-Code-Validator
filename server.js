const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Coupon codes stored in backend array
const coupons = [
  { code: "SAVE10", discount: 10 },
  { code: "WELCOME20", discount: 20 },
  { code: "STUDENT15", discount: 15 },
  { code: "SUPER50", discount: 50 }
];

// Home route
app.get("/", (req, res) => {
  res.send("🎟️ Coupon Code Validator Backend Running!");
});

// Validate coupon
app.post("/validate-coupon", (req, res) => {
  const { price, coupon } = req.body;

  const foundCoupon = coupons.find(
    (item) => item.code.toUpperCase() === coupon.toUpperCase()
  );

  if (!foundCoupon) {
    return res.json({
      success: false,
      message: "Invalid Coupon Code!"
    });
  }

  const discountAmount = (price * foundCoupon.discount) / 100;
  const finalPrice = price - discountAmount;

  res.json({
    success: true,
    coupon: foundCoupon.code,
    discount: foundCoupon.discount,
    discountAmount: discountAmount,
    finalPrice: finalPrice
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});