// Navbar.js
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "@fortawesome/fontawesome-free/css/all.min.css";

const Navbar = () => {
  return (
    <>
      <style>{`
        /* GRADIENT BACKGROUND */
        .navbar-gradient {
          background: linear-gradient(90deg, #ff416c, #ff4b2b, #1dd1a1, #3498db);
          background-size: 300% 300%;
          animation: navGradient 10s ease infinite;
        }

        @keyframes navGradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        /* LOGO Gradient Animation */
        @keyframes logoGradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .animated-logo {
          font-weight: bold;
          font-size: 24px;
          background: linear-gradient(90deg, #fff, #ffcc00, #fff);
          background-size: 300% 300%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: logoGradient 6s ease infinite;
        }

        /* NAV LINKS Gradient Animation */
        @keyframes linkGradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .animated-link {
          font-weight: bold;
          background: linear-gradient(90deg, #ffffff, #ffcc00, #1dd1a1, #3498db);
          background-size: 300% 300%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: linkGradient 5s ease infinite;
        }

        .animated-link:hover {
          text-decoration: underline;
        }
      `}</style>

      <nav
        className="navbar navbar-expand-lg navbar-dark navbar-gradient"
        style={{ padding: "15px 20px" }}
      >
        {/* Logo / Brand */}
        <a className="navbar-brand animated-logo" href="/">
          RentalApp
        </a>

        {/* Toggle button for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible Menu */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto" style={{ gap: "15px" }}>
            <li className="nav-item">
              <a className="nav-link animated-link" href="/">
                ℍ𝕆𝕄𝔼
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link animated-link" href="/contact">
                𝕊ℍ𝕆ℙ
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link animated-link" href="/customcard">
                ℝ𝔼ℕ𝕋
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link animated-link" href="/booked">
                𝔹𝕆𝕆𝕂𝔼𝔻
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
