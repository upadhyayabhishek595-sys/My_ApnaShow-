import React, { useState } from "react";
import axios from "axios";
import Razorpay from "razorpay";

const Payment = () => {
  const [amount, setAmount] = useState(0);

  const handlePayment = async () => {
    try {
      const response = await axios.post("http://localhost:8080/api/payment/create-order", {
        amount: amount,
      });
      const order = response.data;

      const options = {
        key: "your_razorpay_key_id", // Replace with your Razorpay Key ID
        amount: order.amount,
        currency: order.currency,
        name: "Your Company Name",
        description: "Test Transaction",
        order_id: order.id,
        handler: async (response) => {
          const verifyResponse = await axios.post("http://localhost:8080/api/payment/verify-payment", {
            order_id: response.razorpay_order_id,
            payment_id: response.razorpay_payment_id,
            signature: response.razorpay_signature,
          });
          if (verifyResponse.data) {
            alert("Payment Successful!");
          } else {
            alert("Payment Failed!");
          }
        },
        prefill: {
          name: "Customer Name",
          email: "customer@example.com",
          contact: "9999999999",
        },
        theme: {
          color: "#3399cc",
        },
      };

      const rzp = new Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("Payment Error:", error);
    }
  };

  return (
    <div>
      <h1>Razorpay Payment Integration</h1>
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder="Enter Amount"
      />
      <button onClick={handlePayment}>Pay Now</button>
    </div>
  );
};

export default Payment;