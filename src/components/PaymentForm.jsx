// import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// export default function PaymentForm({ eventId, seats, amount }) {
//   const stripe = useStripe();
//   const elements = useElements();
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!stripe || !elements) {
//       alert("Stripe is loading...");
//       return;
//     }

//     try {
//       // ✅ Ensure amount is a number
//       const totalAmount = Number(amount);

//       // 1️⃣ Create Payment Intent
//       const { data } = await axios.post(
//         "http://localhost:5000/api/payment/create-payment-intent",
//         { amount: totalAmount }
//       );

//       // 2️⃣ Confirm Card Payment
//       const result = await stripe.confirmCardPayment(data.clientSecret, {
//         payment_method: {
//           card: elements.getElement(CardElement),
//         },
//       });

//       if (result.error) {
//         alert("Payment Failed ❌ " + result.error.message);
//         return;
//       }

//       // 3️⃣ Save Booking after successful payment
//       if (result.paymentIntent.status === "succeeded") {
//         const token = localStorage.getItem("token");

//         await axios.post(
//           "http://localhost:5000/api/bookings",
//           {
//             eventId: eventId,
//             numSeats: Number(seats),
//             totalAmount: totalAmount,
//             paymentId: result.paymentIntent.id,
//             paymentStatus: "paid",
//             bookingStatus: "active",
//           },
//           {
//             headers: { Authorization: `Bearer ${token}` },
//           }
//         );

//         alert("Payment & Booking Successful ✅");
//         navigate("/my-bookings");
//       }
//     } catch (error) {
//       console.error("Final Payment Error:", error.response?.data || error.message);
//       alert("Server Error ❌ Payment not completed");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <CardElement style={{ base: { fontSize: "16px" } }} />

//       <button style={{ marginTop: "20px" }} disabled={!stripe}>
//         Pay ₹{amount}
//       </button>
//     </form>
//   );
// }


import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function PaymentForm({ eventId, seats, amount }) {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    try {
      // 1. Create Payment Intent
      const { data } = await axios.post(
        "http://localhost:5000/api/payment/create-payment-intent",
        { amount: amount }
      );

      // 2. Confirm payment
      const result = await stripe.confirmCardPayment(data.clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
        },
      });

      if (result.error) {
        alert("Payment Failed ❌ " + result.error.message);
        return;
      }

      // 3. Save booking
      if (result.paymentIntent.status === "succeeded") {
        const token = localStorage.getItem("token");

        await axios.post(
          "http://localhost:5000/api/bookings",
          {
            eventId,
            numSeats: Number(seats),
            paymentId: result.paymentIntent.id,
            amount
          },
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        alert("Payment & Booking Successful ✅");
        navigate("/my-bookings");
      }

    } catch (err) {
      console.error("Payment Error:", err.response?.data || err.message);
      alert("Server Error ❌ Payment not completed");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <CardElement />
      <button style={{ marginTop: "20px" }}>
        Pay ₹{amount}
      </button>
    </form>
  );
}
