// BookedPage.js
import React from "react";
import Navbar from "../Navbar/Navbar";

const BookedPage = () => {
  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  if (bookings.length === 0) {
    return (
      <>
        <Navbar />
        <h2
          style={{
            textAlign: "center",
            marginTop: "50px",
            color: "#888",
            fontSize: "20px",
          }}
        >
          📭 No bookings found!
        </h2>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div
        className="container py-4"
        style={{ background: "#f4f7fb", minHeight: "100vh" }}
      >
        <h2
          className="text-center fw-bold mb-4"
          style={{ color: "#0d6efd", fontSize: "26px" }}
        >
          📑 Your Bookings
        </h2>

        <div className="row g-4">
          {bookings.map((b, index) => (
            <div key={index} className="col-12 col-sm-6 col-lg-4">
              <div
                className="card h-100 shadow-lg border-0"
                style={{
                  borderRadius: "16px",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow =
                    "0 12px 25px rgba(0,0,0,0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 8px 20px rgba(0,0,0,0.1)";
                }}
              >
                {/* Header */}
                <div
                  className="card-header text-white fw-bold"
                  style={{
                    background: "linear-gradient(135deg, #0d6efd, #6610f2)",
                    fontSize: "16px",
                  }}
                >
                  🚘 {b.product?.name || "Unknown Vehicle"}
                </div>

                {/* Image */}
                {b.product?.image && (
                  <img
                    src={b.product.image}
                    alt={b.product.name}
                    className="card-img-top"
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                )}

                {/* Body */}
                <div className="card-body">
                  <p className="mb-1">
                    <b>🏷️ Brand:</b> {b.product?.category || "N/A"}
                  </p>
                  <p
                    className="fw-bold"
                    style={{ fontSize: "18px", color: "#28a745" }}
                  >
                    💰 ₹{b.product?.price || "N/A"}
                  </p>

                  <hr />

                  <h6 className="fw-bold text-primary mb-2">
                    👤 Customer Details
                  </h6>
                  <p className="mb-1">
                    <b>Name:</b> {b.customer?.name}
                  </p>
                  <p className="mb-1">
                    <b>Phone:</b> {b.customer?.phone}
                  </p>
                  <p className="mb-1">
                    <b>Address:</b> {b.customer?.address}
                  </p>
                  <p className="mb-1">
                    <b>Email:</b> {b.customer?.email}
                  </p>
                  <p className="mb-1">
                    <b>Payment:</b> {b.customer?.payment}
                  </p>
                  {b.date && b.time && (
                    <p className="text-muted small mt-2">
                      ⏰ {b.date} at {b.time}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default BookedPage;
