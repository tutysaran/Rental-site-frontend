import React, { useState, useEffect } from "react";

// --- Slides Data ---
const slidesData = [
  { img: "https://i.pinimg.com/1200x/25/ef/d2/25efd2415162841d05484e5e8c287cf2.jpg", name: "Alone", des: "Peaceful Ride" },
  { img: "https://i.pinimg.com/1200x/bb/01/83/bb0183e8d30f3c350ea501b38e060160.jpg", name: "Couple Journey", des: "Forever Together on Wheels" },
  { img: "https://i.pinimg.com/736x/bd/0f/d6/bd0fd6d89952b776a46082b9d5fa5b49.jpg", name: "Exploring Places", des: "Memories on the Road" },
  { img: "https://i.pinimg.com/1200x/0c/1f/52/0c1f52e1412625e652a414914e32ea35.jpg", name: "Find You...", des: "One Day You Achieve Big One..." },
  { img: "https://i.pinimg.com/1200x/09/7d/b0/097db0fe65609c372a0f6ab7e035e0bf.jpg", name: "Born to Stunt", des: "Two Wheels, No Limits" },
];

function Owl() {
  const [slides, setSlides] = useState(slidesData);
  const [isMobile, setIsMobile] = useState(false);

  // --- Handle window resize for responsiveness ---
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // --- Auto Slide ---
  useEffect(() => {
    const interval = setInterval(() => {
      setSlides((prev) => [...prev.slice(1), prev[0]]);
    }, 2000); // change every 2s
    return () => clearInterval(interval);
  }, []);

  // --- Inline Styles ---
  const containerStyle = {
    position: "absolute",
    top: isMobile ? "70%" : "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: isMobile ? "90%" : "1000px",
    height: isMobile ? "400px" : "600px",
    background: "#f5f5f5",
    boxShadow: "0 30px 50px #dbdbdb",
    overflow: "hidden",
  };

  const itemBaseStyle = {
    width: isMobile ? "120px" : "200px",
    height: isMobile ? "180px" : "300px",
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    borderRadius: "20px",
    backgroundPosition: "50% 50%",
    backgroundSize: "cover",
    transition: "0.5s",
    border: "5px solid transparent",
    boxShadow: "0 0 20px rgba(0,0,0,0.4)",
    animation: "borderGlow 3s linear infinite",
  };

  const contentStyle = {
    position: "absolute",
    top: "50%",
    left: isMobile ? "20px" : "100px",
    width: isMobile ? "150px" : "300px",
    textAlign: "left",
    transform: "translateY(-50%)",
    fontFamily: "system-ui",
  };

  const nameStyle = {
    fontSize: isMobile ? "20px" : "40px",
    textTransform: "uppercase",
    fontWeight: "bold",
    marginBottom: "10px",
    background: "linear-gradient(90deg, #ff4d4d, #ffa64d, #4dff88, #4da6ff)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    animation: "textShine 4s linear infinite",
  };

  const desStyle = {
    marginBottom: "10px",
    fontSize: isMobile ? "12px" : "16px",
    background: "linear-gradient(90deg, #fff, #ccc, #fff)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    animation: "textShine 5s linear infinite",
  };

  return (
    <div style={containerStyle}>
      <style>
        {`
          @keyframes borderGlow {
            0% { border-color: #ff4d4d; }
            25% { border-color: #ffa64d; }
            50% { border-color: #4dff88; }
            75% { border-color: #4da6ff; }
            100% { border-color: #ff4d4d; }
          }

          @keyframes textShine {
            0% { background-position: 0% 50%; }
            100% { background-position: 100% 50%; }
          }
        `}
      </style>

      <div style={{ position: "relative", width: "100%", height: "100%" }}>
        {slides.map((slide, index) => {
          let style = { ...itemBaseStyle, backgroundImage: `url(${slide.img})` };

          if (index === 0 || index === 1) {
            style = { ...style, width: containerStyle.width, height: containerStyle.height, top: 0, left: 0, transform: "translate(0,0)", borderRadius: 0 };
          } else {
            style.left = `calc(50% + ${220 * (index - 2)}px)`;
            if (index >= 6) style.opacity = 0;
          }

          return (
            <div key={index} style={style}>
              {index === 1 && (
                <div style={contentStyle}>
                  <div style={nameStyle}>{slide.name}</div>
                  <div style={desStyle}>{slide.des}</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Owl;
