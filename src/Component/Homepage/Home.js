import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom"; // only if you use router for nav

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const videoRef = useRef(null);
  const [animateKey, setAnimateKey] = useState(0); // 🔄 reset text animation

  // --- CAR & BIKE SLIDES ---
  const carImages = ["img/car3.jpg", "img/car8.jpg", "img/car10.jpg", "img/car12.png"];
  const bikeImages = ["img/bike5.jpg", "img/bike8.jpg", "img/bike9.jpg", "img/bike12.jpg"];

  const [carIndex, setCarIndex] = useState(0);
  const [bikeIndex, setBikeIndex] = useState(0);

  useEffect(() => {
    const carInterval = setInterval(() => {
      setCarIndex((prev) => (prev + 1) % carImages.length);
    }, 2000);

    const bikeInterval = setInterval(() => {
      setBikeIndex((prev) => (prev + 1) % bikeImages.length);
    }, 2000);

    return () => {
      clearInterval(carInterval);
      clearInterval(bikeInterval);
    };
  }, []);

  const links = [
    { label: "ℍ𝕆𝕄𝔼", href: "/" },
    { label: "𝕊ℍ𝕆ℙ", href: "/contact" },
    { label: "ℝ𝔼ℕ𝕋", href: "/customcard" },
    { label: "𝔹𝕆𝕆𝕂𝔼𝔻", href: "/booked" },
  ];

  const heroBg = "/img/car1.jpg";

  // 🎬 Handle "Touch Me" click
  const handleTouchMe = (e) => {
    e.preventDefault();
    if (videoRef.current) {
      videoRef.current.play();
    }
    setAnimateKey((prev) => prev + 1); // reset animations
  };

  return (
    <>
    
      <style>{`
        /* RESPONSIVE CSS already here... (kept from your code) */
        @media (max-width: 1200px) { div[style*="height: 720px"] { height: 600px !important; } }
        @media (max-width: 992px) { div[style*="height: 720px"] { height: 500px !important; } }
        @media (max-width: 768px) { div[style*="height: 720px"] { height: 420px !important; } }
        @media (max-width: 480px) { h1 span { font-size: 24px !important; } }
      `}</style>

      {/* HERO SECTION */}
      <div
        style={{
          width: "100%",
          height: "720px",
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          clipPath: "polygon(0 0, 100% 0%, 100% 88%, 0 100%)",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* gradient overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.55), rgba(0,0,0,0.15) 40%, rgba(0,0,0,0))",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* NAVBAR */}
        <nav
          style={{
            width: "100%",
            padding: "16px 54px 16px 24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            position: "absolute",
            top: 0,
            left: 0,
            zIndex: 20,
          }}
        >
          <button
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
            style={{
              fontSize: "28px",
              lineHeight: 1,
              color: "#fff",
              background: "transparent",
              border: "none",
              cursor: "pointer",
              marginRight: "29px",
            }}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </nav>

        {/* MENU OVERLAY */}
        {menuOpen && (
          <div style={{ position: "fixed", inset: 0, zIndex: 9999 }}>
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage: `url(${heroBg})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                filter: "blur(8px) brightness(1.1)",
                transform: "scale(1.06)",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(0,0,0,0.35)",
                backdropFilter: "blur(4px)",
              }}
            />
            <div
              style={{
                position: "relative",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "flex-start",
                paddingTop: "100px",
                paddingLeft: "24px",
                paddingRight: "24px",
                animation: "slideDown 0.35s ease-out both",
              }}
            >
              {links.map((l, i) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    color: "#fff",
                    textDecoration: "none",
                    fontWeight: 700,
                    fontSize: "22px",
                    letterSpacing: "1px",
                    marginBottom: "14px",
                    opacity: 0,
                    animation: "fadeInUp 0.45s ease-out forwards",
                    animationDelay: `${0.12 + i * 0.08}s`,
                  }}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        )}

        {/* HERO CONTENT */}
        <div
          style={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
            textAlign: "center",
            zIndex: 1,
            padding: "0 16px",
          }}
        >
          <h1
            key={animateKey}
            style={{
              color: "#fff",
              textTransform: "uppercase",
              marginBottom: "20px",
            }}
          >
            <span
              style={{
                display: "block",
                fontSize: "52px",
                fontWeight: 800,
                letterSpacing: "16px",
                lineHeight: 1.1,
                opacity: 0,
                animation: "moveInLeft 1.2s ease-out forwards",
                animationDelay: "0.2s",
              }}
            >
              Move In Stress Out
            </span>
            <span
              style={{
                display: "block",
                fontSize: "18px",
                fontWeight: 700,
                letterSpacing: "8px",
                marginTop: "8px",
                opacity: 0,
                animation: "moveInRight 1.2s ease-out forwards",
                animationDelay: "0.5s",
              }}
            >
              Where Comfort Meets Convenience
            </span>
          </h1>

          <a
            href="#"
            className="btn"
            onClick={handleTouchMe}
            style={{
              opacity: 0,
              animation: "moveInBottom 0.7s ease-out forwards",
              animationDelay: "0.9s",
            }}
          >
            🐾 Touch Me 🚫
          </a>
        </div>

        {/* HERO ANIMATIONS */}
        <style>{`
          @keyframes slideDown { from { transform: translateY(-18px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
          @keyframes fadeInUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
          @keyframes moveInLeft { 0% {opacity: 0; transform: translateX(-60px);} 80% {transform: translateX(6px);} 100% {opacity: 1; transform: translateX(0);} }
          @keyframes moveInRight { 0% {opacity: 0; transform: translateX(60px);} 80% {transform: translateX(-6px);} 100% {opacity: 1; transform: translateX(0);} }
          @keyframes moveInBottom { 0% {opacity: 0; transform: translateY(30px);} 100% {opacity: 1; transform: translateY(0);} }
          .btn { padding:14px 28px; border-radius:999px; background:#fff; color:#333; font-weight:700; cursor:pointer; }
        `}</style>
      </div>

     {/* Logo Video */}
<div
  className="logoVideo"
  style={{
    width: "150px",
    height: "150px",
    borderRadius: "50%",
    overflow: "hidden",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
    margin: "0 auto",
    marginBottom: "16px",
  }}
>
  <video
    ref={videoRef}
    loop
    style={{ width: "100%", height: "100%", objectFit: "cover" }}
  >
    <source src="img/logo.mp4" type="video/mp4" />
  </video>
</div>

{/* Background Image Section */}
<div
  className="vijay2"
  style={{
    flex: 1,
    width: "100%",
    height: "720px", // default desktop height
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    backgroundImage: `url("/img/vijay2.jpg")`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    filter: "brightness(1.1)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    color: "#fff",
    clipPath:
      "polygon(0% 0%, 100% 0%, 100% 86%, 63% 86%, 50% 100%, 34% 88%, 0 88%)",
  }}
>
  <h1
    style={{
      fontSize: "42px",
      fontWeight: "800",
      opacity: 0,
      animation: "moveInLeft 2.5s ease-out forwards",
      animationDelay: "1.8s",
      animationIterationCount: "10"

    }}
  >
    𝕀’𝕞 𝕟𝕠𝕥 𝕒𝕓𝕝𝕖 𝕥𝕠 𝕞𝕒𝕜𝕖 𝕒 𝕕𝕖𝕔𝕚𝕤𝕚𝕠𝕟
  </h1>

  <h1
    style={{
      fontSize: "42px",
      fontWeight: "800",
      marginTop: "20px",
      opacity: 0,
      animation: "moveInRight 2.5s ease-out forwards",
      animationDelay: "2s",
       animationIterationCount: "10"
    }}
  >
    ℂ𝕒𝕣 𝔸𝕙𝕙𝕙 💔 𝔹𝕚𝕜𝕖 𝔸𝕙𝕙𝕙
  </h1>

  <style>{`
    @keyframes moveInLeft {
      0% {opacity: 0; transform: translateX(-60px);}
      80% {transform: translateX(6px);}
      100% {opacity: 1; transform: translateX(0);}
    }
    @keyframes moveInRight {
      0% {opacity: 0; transform: translateX(60px);}
      80% {transform: translateX(-6px);}
      100% {opacity: 1; transform: translateX(0);}
    }

    /* Tablet */
    @media (max-width: 768px) {
      .vijay2 {
        height: 500px !important; /* shrink height instead of 100vh */
        background-size: cover !important;
        clip-path: none !important;
      }
      .vijay2 h1 {
        font-size: 28px !important;
        line-height: 1.4;
        padding: 0 10px;
      }
    }

    /* Mobile */
    @media (max-width: 480px) {
      .vijay2 {
        height: 380px !important;
        background-size: cover !important;
        clip-path: none !important;
      }
      .vijay2 h1 {
        font-size: 22px !important;
      }
    }
  `}</style>
</div>





 {/* SPLIT SECTION (below hero) */}
      <style>
        {`
          @keyframes borderRotate {
            0% { border-color: red; }
            25% { border-color: orange; }
            50% { border-color: pink; }
            75% { border-color: blue; }
            100% { border-color: red; }
          }
          .animated-border {
            border: 6px solid red;
            border-radius: 12px;
            animation: borderRotate 2s linear infinite;
            transition: opacity 0.8s ease-in-out;
          }
        `}
      </style>

      <div
  className="img g-3"
  style={{ display: "flex", padding: "60px 40px", alignItems: "center" }}
>
  {/* left image (CAR slideshow) */}
  <div className="image-container-left g-2" style={{ flex: 1, paddingRight: "30px",marginBottom:"20px" }}>
    <img
      src={carImages[carIndex]}
      alt="Car"
      className="animated-border"
      style={{
        width: "100%",
        height: "800px",
        objectFit: "cover",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}
    />
  </div>

  {/* right image (BIKE slideshow) */}
  <div className="image-container-right g-2" style={{ flex: 1 ,marginBottom:"20px" }}>
    <img
      src={bikeImages[bikeIndex]}
      alt="Bike"
      className="animated-border"
      style={{
        width: "100%",
        height: "800px",
        objectFit: "cover",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}
    />
  </div>
  <br></br>

  <style>{`
    @media (max-width: 768px) {
      div.img.g-3 {
        flex-direction: column !important; /* stack vertically */
        padding: 20px 15px !important;
      }
      .image-container-left,
      .image-container-right {
        padding: 0 !important;
        width: 100% !important;
      }
      .image-container-left img,
      .image-container-right img {
        height: 400px !important; /* smaller height on mobile */
      }
    }
  `}</style>
</div>

<div>
  <div
    className="responsive-section"
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "40px",
    }}
  >
    <div
      className="text-content"
      style={{
        flex: 1,
        paddingRight: "40px",
        backgroundColor: "#f9f9f9",
      }}
    >
      <h1 style={{ color: "#28a745", marginBottom: "30px" }}>
        𝔸 𝕊𝕄𝕀𝕃𝔼 𝕂𝔼𝔼ℙ𝕊 𝕃𝕀𝔽𝔼 𝕀ℕ 𝔾𝔼𝔸ℝ...
      </h1>
      <h3 style={{ marginBottom: "10px" }}>YOU'RE BUILT FOR SPEED, MADE FOR VICTORY</h3>
      <p style={{ marginBottom: "30px", lineHeight: "1.6" }}>
        True bike riders fear no road,
        No storm, no night, no heavy load.
        Every twist and turn they face,
        With courage, speed, and endless grace.
        Adventure fuels their fearless soul.
      </p>
      <h3 style={{ marginBottom: "10px" }}>YOU'RE GOING TO LIVE LIFE IN THE FAST LANE</h3>
      <p style={{ marginBottom: "30px", lineHeight: "1.6" }}>
        True car racers fear no track,
        No sharp turn, no speed attack.
        Every curve they boldly chase,
        With focus, skill, and steady pace.
        Victory fuels their fearless drive.
      </p>
      <a
        href="#"
        style={{
          color: "#28a745",
          textDecoration: "none",
          fontWeight: "bold",
          fontSize: "18px",
          borderBottom: "2px solid #28a745",
          paddingBottom: "4px",
        }}
      >
        Learn more →
      </a>
    </div>

    <div
      className="image-container"
      style={{
        flex: 1,
        position: "relative",
        height: "400px",
      }}
    >
      {/* Images with absolute positioning */}
      <img
        src="https://i.pinimg.com/736x/55/3c/98/553c9850c62c90be7342bd7e8b3620e3.jpg"
        alt="Nature 1"
        className="hover-glow"
        style={{
          width: "320px",
          height: "220px",
          objectFit: "cover",
          borderRadius: "8px",
          position: "absolute",
          top: 0,
          left: 0,
          transition: "all 0.3s ease",
          boxShadow: "0 0 20px 5px rgba(255,0,0,0.5)",
          animation: "glow 2s infinite alternate",
        }}
      />
    
      <img
        src="https://i.pinimg.com/736x/20/f2/40/20f24026658a6d0dd642e23ae13600f5.jpg"
        alt="Nature 2"
        className="hover-glow"
        style={{
          width: "320px",
          height: "220px",
          objectFit: "cover",
          borderRadius: "8px",
          position: "absolute",
          top: "80px",
          left: "100px",
          transition: "all 0.3s ease",
          boxShadow: "0 0 20px 5px rgba(0,255,255,0.5)",
          animation: "glow 2s infinite alternate",
          marginBottom:"20px"
        }}
      />
      <img
        src="https://i.pinimg.com/736x/80/e9/04/80e9044b85b1d3eaca002f124fbf4043.jpg"
        alt="Nature 3"
        className="hover-glow"
        style={{
          width: "320px",
          height: "220px",
          objectFit: "cover",
          borderRadius: "8px",
          position: "absolute",
          top: "160px",
          left: "200px",
          transition: "all 0.3s ease",
          boxShadow: "0 0 20px 5px rgba(255,255,0,0.5)",
          animation: "glow 2s infinite alternate",
        }}
      />
    </div>

    <style>{`
      /* Hover effect */
      .hover-glow:hover {
        transform: translateY(-10px) scale(1.05);
        box-shadow: 0 15px 25px rgba(255,255,255,0.8);
        z-index: 10;
      }
      /* Glow animation */
      @keyframes glow {
        0% { box-shadow: 0 0 10px 2px rgba(255,255,255,0.3); }
        50% { box-shadow: 0 0 20px 10px rgba(255,255,255,0.7); }
        100% { box-shadow: 0 0 10px 2px rgba(255,255,255,0.3); }
      }

      /* MOBILE RESPONSIVE */
      @media (max-width: 768px) {
        .responsive-section {
          flex-direction: column !important;
          padding: 20px !important;
        }
        .text-content, .image-container {
          flex: none !important;
          max-width: 100% !important;
          margin-bottom: 20px !important;
          height: auto !important;
          position: static !important;
        }
        .image-container img {
          position: relative !important;
          width: 100% !important;
          height: auto !important;
          max-height: 240px !important;
          margin-bottom: 15px;
          left: initial !important;
          top: initial !important;
          box-shadow: 0 0 16px rgba(0,0,0,0.2) !important;
        }
      }
    `}</style>
  </div>
</div>

<div>
  <h1 className="text-center text-success"style={{textAlign:"center",color:"#28a745"}}>𝕐𝕆𝕌ℝ ℝ𝕀𝔻𝔼, 𝕐𝕆𝕌ℝ 𝕎𝔸𝕐 — 𝔹𝕌𝕐 𝕠𝕣 ℝ𝔼ℕ𝕋 𝕋𝕆𝔻𝔸𝕐!</h1>
</div>
{/* FOOTER SECTION */}
<footer className="rental-footer">
  <div className="footer-container">
    {/* About Section */}
    <div>
      <h3>🏍️ RentalShop</h3>
      <p>
        Your trusted rental partner for cars, bikes, and more.  
        Affordable prices, flexible plans, and 24/7 support.
      </p>
    </div>

    {/* Quick Links */}
    <div>
      <h3>Quick Links</h3>
      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/shop">Shop</a></li>
        <li><a href="/rent">Rentals</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
    </div>

    {/* Contact Info */}
    <div>
      <h3>Contact Us</h3>
      <p>📍 123 Rental Street, Chennai, India</p>
      <p>📞 +91 98765 43210</p>
      <p>📧 support@rentalshop.com</p>
    </div>

    {/* Newsletter */}
    <div>
      <h3>Stay Updated</h3>
      <p>Subscribe to get exclusive rental offers & updates.</p>
      <div className="newsletter">
        <input type="email" placeholder="Enter your email" />
        <button>Subscribe</button>
      </div>
    </div>
  </div>

  {/* Bottom Bar */}
  <div className="footer-bottom">
    © {new Date().getFullYear()} RentalShop. All rights reserved.
  </div>

  <style>{`
    .rental-footer {
      width: 100%;
      color: #fff;
      padding: 60px 20px;
      margin-top: 60px;
      background: linear-gradient(270deg, #1f2937, #374151, #111827, #2563eb);
      background-size: 600% 600%;
      animation: gradientShift 12s ease infinite;
    }

    .footer-container {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 40px;
    }

    .footer-container h3 {
      font-size: 18px;
      margin-bottom: 16px;
      color: #fff;
    }

    .footer-container p, 
    .footer-container li, 
    .footer-container a {
      font-size: 14px;
      color: #d1d5db;
      line-height: 24px;
      text-decoration: none;
    }

    .footer-container a:hover {
      color: #f97316;
    }

    .newsletter {
      display: flex;
      margin-top: 10px;
    }

    .newsletter input {
      flex: 1;
      padding: 10px;
      border-radius: 6px 0 0 6px;
      border: none;
      outline: none;
    }

    .newsletter button {
      background-color: #f97316;
      color: #fff;
      border: none;
      padding: 10px 16px;
      border-radius: 0 6px 6px 0;
      cursor: pointer;
      transition: background 0.3s;
    }

    .newsletter button:hover {
      background-color: #ea580c;
    }

    .footer-bottom {
      margin-top: 40px;
      border-top: 1px solid rgba(255, 255, 255, 0.2);
      padding-top: 20px;
      text-align: center;
      font-size: 14px;
      color: #d1d5db;
    }

    @keyframes gradientShift {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    /* Responsive */
    @media (max-width: 768px) {
      .rental-footer {
        padding: 40px 15px;
      }
    }


     `}</style>
</footer>

    </>
  );
}

export default Home;
