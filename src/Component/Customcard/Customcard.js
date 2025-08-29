// CustomCard.js
import React, { useEffect, useState } from "react";
import { Card, Spin, Empty, Input } from "antd";
import { useNavigate } from "react-router-dom";
import Navbar from "../Navbar/Navbar";

const { Meta } = Card;
const { Search } = Input;

// --- helper: normalize fancy unicode to plain text ---
const normalizeText = (str = "") => {
  return str
    .normalize("NFKD")
    .replace(/[\u{1D400}-\u{1D7FF}]/gu, (ch) => {
      // map bold/italic Unicode characters back to ASCII
      const plain = ch.codePointAt(0) - 0x1d3bf;
      return String.fromCharCode(plain);
    })
    .toLowerCase();
};

const CustomCard = () => {
  const [vehicles, setVehicles] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://rental-site-pi.vercel.app/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setVehicles(data);
          setFiltered(data);
        } else if (Array.isArray(data.products)) {
          setVehicles(data.products);
          setFiltered(data.products);
        } else {
          setVehicles([]);
          setFiltered([]);
        }
      })
      .catch((err) => console.error("Fetch error:", err))
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (value) => {
    setSearchTerm(value);
    if (!value.trim()) {
      setFiltered(vehicles);
      return;
    }

    const lower = normalizeText(value);

    const results = vehicles.filter(
      (v) =>
        (v.brand && normalizeText(v.brand).includes(lower)) ||
        (v.name && normalizeText(v.name).includes(lower))
    );

    setFiltered(results);
  };

  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: 50 }}>
        <Spin size="large" tip="Loading vehicles..." />
      </div>
    );
  }

  if (vehicles.length === 0) {
    return (
      <div style={{ textAlign: "center", marginTop: 50 }}>
        <Empty description="No vehicles found" />
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div style={{ padding: "20px" }}>
        {/* 🔎 Search Bar */}
        <div style={{ marginBottom: 20, textAlign: "center" }}>
          <Search
            placeholder="Search by brand or name..."
            enterButton
            size="large"
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            onSearch={handleSearch}
            style={{ maxWidth: 400 }}
          />
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "30px",
            justifyContent: "flex-start",
          }}
        >
          {filtered.map((v) => (
            <div
              key={v._id}
              style={{
                width: "23%", // approx col-3
                minWidth: 250,
              }}
            >
              <Card
                hoverable
                style={{
                  width: "100%",
                  backgroundColor: "#492581",
                  color: "#fff",
                  borderRadius: "12px",
                  overflow: "hidden",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                  transition: "transform 0.3s ease, boxShadow 0.3s ease",
                  textAlign: "center",
                  marginBottom: 20,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-10px) scale(1.03)";
                  e.currentTarget.style.boxShadow =
                    "0 15px 25px rgba(0,0,0,0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 12px rgba(0,0,0,0.2)";
                }}
                cover={
                  <img
                    src={v.image}
                    alt={v.name}
                    style={{
                      width: "100%",
                      height: 300,
                      objectFit: "cover",
                      transition: "transform 0.5s ease",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.transform = "scale(1.1)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.transform = "scale(1)")
                    }
                  />
                }
              >
                <Meta title={<b>🚨 {v.brand}</b>} style={{ color: "#fff" }} />
                <p style={{ margin: "5px 0" }}>
                  <b>🏍 {v.name}</b>
                </p>
                <p style={{ margin: "5px 0" }}>
                  <strong>💵 Price:</strong> ₹{v.price} ⌚({v.duration})
                </p>
                <p style={{ margin: "5px 0" }}>
                  <strong>⛽ Type:</strong> {v.type}
                </p>
                <p style={{ margin: "5px 0" }}>
                  <strong>💭 Mileage:</strong> {v.mileage} km
                </p>
                <p style={{ margin: "5px 0" }}>
                  <strong>📂 Category:</strong> {v.category}
                </p>
                <button
                  onClick={() => navigate(`/DetailsPage/${v._id}`)}
                  style={{
                    width: "150px",
                    padding: "8px 0",
                    borderRadius: "6px",
                    border: "none",
                    backgroundColor: "#ff4d4f",
                    color: "#fff",
                    cursor: "pointer",
                    marginTop: 10,
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#e04144")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "#ff4d4f")
                  }
                >
                  𝔹𝕆𝕆𝕂𝕀ℕ𝔾 ℕ𝕆𝕎
                </button>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default CustomCard;
