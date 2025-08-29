import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const DetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    email: "",
    payment: "Online",
  });

  // 🔹 Fetch product by ID
  useEffect(() => {
    fetch(`https://rental-site-pi.vercel.app/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch(() => setProduct(null));
  }, [id]);

  const handleChange = (e) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!customer.name || !customer.phone || !customer.address || !customer.email) {
      alert("⚠️ Please fill all fields before submitting!");
      return;
    }

    const existing = JSON.parse(localStorage.getItem("bookings")) || [];

    // ✅ Save both product & customer details
    existing.push({ product, customer });
    localStorage.setItem("bookings", JSON.stringify(existing));

    navigate("/booked");
  };

  if (!product) return <p style={{ textAlign: "center" }}>⏳ Loading product...</p>;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f6f9",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "30px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "500px",
          background: "#fff",
          padding: "30px",
          borderRadius: "16px",
          boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#1890ff", fontWeight: "600" }}>
          🚗 Customer Details for {product?.name}
        </h2>

        {/* Inputs */}
        <input placeholder="Full Name" name="name" value={customer.name} onChange={handleChange} style={inputStyle} />
        <input placeholder="Phone Number" name="phone" value={customer.phone} onChange={handleChange} style={inputStyle} />
        <input placeholder="Address" name="address" value={customer.address} onChange={handleChange} style={inputStyle} />
        <input placeholder="Email Address" name="email" value={customer.email} onChange={handleChange} style={inputStyle} />

        <select
          name="payment"
          value={customer.payment}
          onChange={handleChange}
          style={{ ...inputStyle, background: "#fafafa", cursor: "pointer" }}
        >
          <option value="Online">💳 Online Payment</option>
          <option value="COD">💵 Cash on Delivery</option>
        </select>

        <button
          onClick={handleSubmit}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "15px",
            background: "#1890ff",
            color: "#fff",
            fontWeight: "600",
            fontSize: "16px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            transition: "0.3s",
          }}
          onMouseOver={(e) => (e.target.style.background = "#40a9ff")}
          onMouseOut={(e) => (e.target.style.background = "#1890ff")}
        >
          ✅ Final Submit
        </button>
      </div>
    </div>
  );
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  margin: "8px 0",
  border: "1px solid #d9d9d9",
  borderRadius: "8px",
  fontSize: "15px",
  outline: "none",
};

export default DetailsPage;
