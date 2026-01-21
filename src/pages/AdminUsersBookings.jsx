// import React, { useEffect, useState } from "react";
// import API from "../api";

// function AdminUsersBookings() {
//   const [data, setData] = useState([]);

//   useEffect(() => {
//     fetchUsersWithBookings();
//   }, []);

//   const fetchUsersWithBookings = async () => {
//     try {
//       const token = localStorage.getItem("token");

//       const res = await fetch(`${API}/admin/users-with-bookings`, {
//         headers: {
//           Authorization: "Bearer " + token,
//         },
//       });

//       const result = await res.json();
//       setData(result);
//     } catch (err) {
//       console.log("Error fetching:", err);
//     }
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>All Users & Their Bookings</h2>

//       {data.map((item, i) => (
//         <div
//           key={i}
//           style={{
//             background: "#f5f5f5",
//             margin: "15px 0",
//             padding: "15px",
//             borderRadius: "8px"
//           }}
//         >
//           <h3>User: {item.user.name}</h3>
//           <p>Email: {item.user.email}</p>
//           <p>Phone: {item.user.phone}</p>

//           <h4>Bookings:</h4>

//           {item.bookings.length === 0 ? (
//             <p>No bookings yet</p>
//           ) : (
//             item.bookings.map((b, j) => (
//               <div
//                 key={j}
//                 style={{
//                   background: "white",
//                   padding: "10px",
//                   margin: "10px 0",
//                   borderRadius: "6px",
//                   border: "1px solid #ddd"
//                 }}
//               >
//                 <p><b>Status:</b> {b.status}</p>
//                 <p><b>Payment:</b> {b.paymentStatus}</p>
//                 <p><b>Seats:</b> {b.numSeats}</p>
                
//                 {b.event ? (
//                   <>
//                     <p><b>Event:</b> {b.event.title}</p>
//                     <p><b>Date:</b> {new Date(b.event.date).toDateString()}</p>
//                     <p><b>Location:</b> {b.event.location}</p>
//                   </>
//                 ) : (
//                   <p>No event found (maybe deleted)</p>
//                 )}
//               </div>
//             ))
//           )}
//         </div>
//       ))}
//     </div>
//   );
// }

// export default AdminUsersBookings;



// import React, { useEffect, useState } from "react";
// import API from "../api";



// function AdminUsersBookings() {
//   const [data, setData] = useState([]);

//   useEffect(() => {
//     fetchUsersWithBookings();
//   }, []);

//   const fetchUsersWithBookings = async () => {
//     try {
//       const token = localStorage.getItem("token");

//       const res = await fetch(`${API}/admin/users-with-bookings`, {
//         headers: {
//           Authorization: "Bearer " + token,
//         },
//       });

//       const result = await res.json();
//       setData(result);
//     } catch (err) {
//       console.log("Error fetching:", err);
//     }
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>All Users & Their Bookings</h2>

//       {data.map((item, i) => (
//         <div
//           key={i}
//           style={{
//             background: "#f5f5f5",
//             margin: "15px 0",
//             padding: "15px",
//             borderRadius: "8px"
//           }}
//         >
//           <h3>User: {item.user.name} (ID: {item.user._id})</h3>
//           <p>Email: {item.user.email}</p>
//           <p>Phone: {item.user.phone || "-"}</p>

//           <h4>Bookings:</h4>

//           {item.bookings.length === 0 ? (
//             <p>No bookings yet</p>
//           ) : (
//             item.bookings.map((b, j) => (
//               <div
//                 key={j}
//                 style={{
//                   background: "white",
//                   padding: "10px",
//                   margin: "10px 0",
//                   borderRadius: "6px",
//                   border: "1px solid #ddd"
//                 }}
//               >
//                 <p><b>Booking ID:</b> {b._id}</p>
//                 <p><b>User ID:</b> {b.user}</p>
//                 {b.event ? (
//                   <>
//                     <p><b>Event ID:</b> {b.event._id}</p>
//                     <p><b>Event:</b> {b.event.title}</p>
//                     <p><b>Date:</b> {new Date(b.event.date).toDateString()}</p>
//                     <p><b>Location:</b> {b.event.location}</p>
//                     <p><b>Price per Ticket:</b> ₹{b.event.price}</p>
//                     <p><b>Total Amount:</b> ₹{b.event.price * b.numSeats}</p>
//                   </>
//                 ) : (
//                   <p>No event found (maybe deleted)</p>
//                 )}
//                 <p><b>Seats:</b> {b.numSeats}</p>
//                 <p><b>Status:</b> {b.status}</p>
//                 <p><b>Payment:</b> {b.paymentStatus}</p>
//               </div>
//             ))
//           )}
//         </div>
//       ))}
//     </div>
//   );
// }

// export default AdminUsersBookings;




import React, { useEffect, useState } from "react";
import API from "../api";
import "../css/AdminUsersBookings.css";

function AdminUsersBookings() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchUsersWithBookings();
  }, []);

  const fetchUsersWithBookings = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`${API}/admin/users-with-bookings`, {
        headers: {
          Authorization: "Bearer " + token,
        },
      });

      const result = await res.json();
      setData(result);
    } catch (err) {
      console.log("Error fetching:", err);
    }
  };

  return (
    <div className="admin-users-container">
      <h2>All Users & Their Bookings</h2>

      {data.map((item, i) => (
        <div key={i} className="user-card">
          <h3>User: {item.user.name} (ID: {item.user._id})</h3>
          <p>Email: {item.user.email}</p>
          <p>Phone: {item.user.phone || "-"}</p>

          <h4>Bookings:</h4>

          {item.bookings.length === 0 ? (
            <p>No bookings yet</p>
          ) : (
            item.bookings.map((b, j) => (
              <div key={j} className="booking-card">
                <p><b>User ID:</b> {b.user}</p>
                <p><b>Booking ID:</b> {b._id}</p>
                {/* <p><b>User ID:</b> {b.user}</p> */}

                {b.event ? (
                  <>
                  <p><b>Event ID:</b> {b.event._id}</p>
                    <p><b>Event:</b> {b.event.title}</p>
                    <p><b>Date:</b> {new Date(b.event.date).toDateString()}</p>
                    <p><b>Location:</b> {b.event.location}</p>
                    <p><b>Price:</b> ₹{b.event.price}</p>
                    <p><b>Total:</b> ₹{b.event.price * b.numSeats}</p>
                  </>
                ) : (
                  <p>No event found</p>
                )}

                <p><b>Seats:</b> {b.numSeats}</p>
                <p><b>Status:</b> {b.status}</p>
                <p><b>Payment:</b> {b.paymentStatus}</p>
              </div>
            ))
          )}
        </div>
      ))}
    </div>
  );
}

export default AdminUsersBookings;
