document.getElementById("applyBtn").addEventListener("click", async () => {
  const price = Number(document.getElementById("price").value);
  const coupon = document.getElementById("coupon").value;

  try {
    const response = await fetch("http://localhost:5000/validate-coupon", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        price: price,
        coupon: coupon
      })
    });

    const data = await response.json();

    if (data.success) {
      document.getElementById("message").innerHTML =
        "✅ Coupon Applied Successfully!";
      document.getElementById("message").style.color = "green";

      document.getElementById("originalPrice").innerText = price;
      document.getElementById("discountPercent").innerText = data.discount;
      document.getElementById("discountAmount").innerText = data.discountAmount;
      document.getElementById("finalPrice").innerText = data.finalPrice;
    } else {
      document.getElementById("message").innerHTML =
        "❌ Invalid Coupon Code!";
      document.getElementById("message").style.color = "red";
    }
  } catch (err) {
    console.log(err);
    alert("Backend connection failed!");
  }
});