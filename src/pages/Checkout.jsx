import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import PaymentForm from "../components/PaymentForm";
import { useSearchParams } from "react-router-dom";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

export default function Checkout() {
  const [searchParams] = useSearchParams();

  const eventId = searchParams.get("eventId");
  const seats = searchParams.get("seats");
  const price = searchParams.get("price");

  const totalAmount = Number(price) * Number(seats);

  return (
    <Elements stripe={stripePromise}>
      <div style={{ maxWidth: "400px", margin: "50px auto" }}>
        <h2>Complete Payment</h2>

        <p><b>Seats:</b> {seats}</p>
        <p><b>Price per seat:</b> ₹{price}</p>
        <p><b>Total:</b> ₹{totalAmount}</p>

        <PaymentForm 
          eventId={eventId}
          seats={seats}
          amount={totalAmount}
        />
      </div>
    </Elements>
  );
}

