import React, { useEffect, useState } from "react";
import API from "../api";
import "../css/MyBookings.css";

function MyBookings() {
  const token = localStorage.getItem("token");
  const [bookings, setBookings] = useState([]);
  const [msg, setMsg] = useState("");

  // ================= LOAD BOOKINGS =================
  const loadBookings = async () => {
    try {
      const res = await fetch(`${API}/bookings/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();

      if (res.ok) {
        setBookings(data);
        setMsg("");
      } else {
        setMsg(data.message || "Error loading bookings");
      }
    } catch {
      setMsg("Error loading bookings");
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  // ================= CANCEL BOOKING =================
  const cancelBooking = async (id) => {
    try {
      const res = await fetch(`${API}/bookings/${id}/cancel`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();

      if (res.ok) {
        setMsg("Booking cancelled successfully!");
        loadBookings();
      } else {
        setMsg(data.message || "Cancel failed");
      }
    } catch {
      setMsg("Error cancelling booking");
    }
  };

  // ================= FILTER ACTIVE BOOKINGS =================
  const activeBookings = bookings.filter(
    (b) => (b.bookingStatus || b.status) === "active"
  );

  return (
    <div className="bookings-container">
      <h2>My Bookings</h2>

      {msg && <p className="bookings-msg">{msg}</p>}

      {activeBookings.length === 0 ? (
        <p className="no-bookings">No active bookings!</p>
      ) : (
        activeBookings.map((b) => {
          const bookingStatus = b.bookingStatus || b.status;
          const paymentStatus = b.paymentStatus || "pending";

          // price fallback (old records may not have totalAmount)
          const totalAmount =
            b.totalAmount || (b.event?.price || 0) * (b.numSeats || 1);

          return (
            <div key={b._id} className="booking-card">
              <p><b>Booking ID:</b> {b._id}</p>

              <p><b>Event:</b> {b.event?.title}</p>

              <p>
                <b>Date:</b>{" "}
                {b.event?.date
                  ? new Date(b.event.date).toLocaleDateString()
                  : "-"}
              </p>

              <p><b>Seats:</b> {b.numSeats}</p>

              <p><b>Price per Ticket:</b> ₹{b.event?.price || 0}</p>

              <p><b>Total Amount:</b> ₹{totalAmount}</p>

              <p>
                <b>Payment Status:</b>{" "}
                <span className={`status-${paymentStatus}`}>
                  {paymentStatus}
                </span>
              </p>

              <p>
                <b>Booking Status:</b>{" "}
                <span className={`status-${bookingStatus}`}>
                  {bookingStatus}
                </span>
              </p>

              <p>
                <b>Booked on:</b>{" "}
                {new Date(b.createdAt).toLocaleString()}
              </p>

              {bookingStatus === "active" && (
                <button
                  className="cancel-btn"
                  onClick={() => cancelBooking(b._id)}
                >
                  Cancel Booking
                </button>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}

export default MyBookings;
