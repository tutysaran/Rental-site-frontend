import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Owl from "./Owl";

const Contact = () => {
  return (
    <>
      <div>
        {/* NAVBAR */}
        <div className="container">
          <style>{`
            /* Gradient background animation */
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

            /* Logo Gradient */
            .animated-logo {
              font-weight: bold;
              font-size: 26px;
              background: linear-gradient(90deg, #fff, #ffcc00, #fff);
              background-size: 300% 300%;
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
              animation: logoGradient 6s ease infinite;
            }

            @keyframes logoGradient {
              0% { background-position: 0% 50%; }
              50% { background-position: 100% 50%; }
              100% { background-position: 0% 50%; }
            }

            /* Nav Links Gradient */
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

            @keyframes linkGradient {
              0% { background-position: 0% 50%; }
              50% { background-position: 100% 50%; }
              100% { background-position: 0% 50%; }
            }
          `}</style>

          <nav
            className="navbar navbar-expand-lg navbar-dark navbar-gradient"
            style={{ padding: "25px" }}
          >
            <a className="navbar-brand animated-logo" href="/">
              
            </a>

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

            <div className="collapse navbar-collapse" id="navbarNav">
              <div
                className="w-100 flex-column flex-lg-row"
                style={{ display: "flex", justifyContent: "space-between" }}
              >
                <ul className="navbar-nav">
                  <li className="nav-item">
                    <a className="nav-link animated-link" href="/">
                      HOME
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link animated-link" href="/contact">
                      SHOP
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link animated-link" href="/customcard">
                      RENT
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link animated-link" href="/booked">
                      BOOKED
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </nav>
        </div>

        {/* HERO SECTION */}
        <div
          className="d-flex flex-column justify-content-center align-items-center"
          style={{
            backgroundImage: "url(/other/img-1.jpg)",
            backgroundSize: "cover",
            height: "200px",
            marginTop: "-40px",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            marginBottom: "300px",
          }}
        >
          <h1 style={{ textAlign: "center", marginTop: "30px", color: "green" }}>
            𝕊ℍ𝕆ℙ
          </h1>
          <h1 style={{ textAlign: "center", color: "red", marginTop: "-30px" }}>
            ____
          </h1>
          <p style={{ textAlign: "center", color: "red" }}>Home &gt; Contact</p>
        </div>

        {/* OWL CAROUSEL */}
       <div style={{ position: "relative", marginBottom:"650px" }}>
  <Owl />
</div>


        {/* CONTACT FORM + DETAILS */}
        <div className="container">
          <div className="row">
            {/* FORM */}
            <div className="col-lg-6 col-sm-12">
              <label htmlFor="name">
                Name <span style={{ color: "red" }}>*</span>
              </label>
              <input
                type="text"
                className="form-control"
                id="name"
                style={{ height: "50px" }}
              />
              <br />

              <label htmlFor="email">
                Email <span style={{ color: "red" }}>*</span>
              </label>
              <input
                type="email"
                className="form-control"
                id="email"
                style={{ height: "50px" }}
              />
              <br />

              <label htmlFor="subject">
                Subject <span style={{ color: "red" }}>*</span>
              </label>
              <input
                type="text"
                className="form-control"
                id="subject"
                style={{ height: "50px" }}
              />
              <br />

              <label htmlFor="message">
                Message <span style={{ color: "red" }}>*</span>
              </label>
              <textarea
                className="form-control"
                rows="5"
                id="message"
              ></textarea>
              <br />

              <button
                type="submit"
                className="btn btn-danger"
                style={{ borderRadius: "15px" }}
              >
                Submit
              </button>
            </div>

            {/* CONTACT INFO */}
            <div className="col-lg-6 col-sm-12">
              <h3 style={{ marginTop: "20px", color: "blue" }}>
                𝔽𝕆𝕃𝕃𝕆𝕎 𝕋ℍ𝔼 ℝ𝕌𝕃𝔼𝕊
              </h3>
              <h1 style={{ color: "red", marginTop: "-30px" }}>____</h1>
              <br />
              <p style={{ color: "blue" }}>
                <b style={{ color: "green" }}>
                  1. 𝕍𝕒𝕝𝕚𝕕 𝕀𝔻 & 𝕃𝕚𝕔𝕖𝕟𝕤𝕖 –{" "}
                </b>
                Customers must provide a government ID and a valid driving license
                at the time of booking.
              </p>
              <p style={{ color: "blue" }}>
                <b style={{ color: "green" }}>2. 𝔸𝕕𝕧𝕒𝕟𝕔𝕖 𝔹𝕠𝕠𝕜𝕚𝕟𝕘 𝔻𝕖𝕡𝕠𝕤𝕚𝕥 – </b>
                A refundable security deposit is required to confirm the vehicle booking.
              </p>
              <p style={{ color: "blue" }}>
                <b style={{ color: "green" }}>3. 𝕍𝕖𝕙𝕚𝕔𝕝𝕖 𝕀𝕟𝕤𝕡𝕖𝕔𝕥𝕚𝕠𝕟 – </b>
                Inspect the vehicle condition before pickup; any existing damages will
                be noted in the agreement.
              </p>
              <p style={{ color: "blue" }}>
                <b style={{ color: "green" }}>4. 𝕊𝕒𝕗𝕖 & 𝕆𝕗𝕗𝕖𝕣𝕖𝕟𝕔𝕖 – </b>
                Drive within speed limits and follow all local traffic rules; reckless
                driving is strictly prohibited.
              </p>
              <p style={{ color: "blue" }}>
                <b style={{ color: "green" }}>5. 𝕃𝕚𝕓𝕚𝕝𝕚𝕥𝕪 & 𝕀𝕟𝕤𝕦𝕣𝕒𝕟𝕔𝕖 – </b>
                In case of accidents or damages, the renter is responsible as per
                insurance and rental agreement terms.
              </p>
              <p style={{ color: "blue" }}>
                <b style={{ color: "green" }}>6. 𝔽𝕦𝕖𝕝 & ℝ𝕖𝕥𝕦𝕣𝕟 ℙ𝕠𝕝𝕚𝕔𝕪 – </b>
                Return the vehicle with the same fuel level and in the same condition as
                received.
              </p>
              <br />
            </div>
          </div>
        </div>

        <br />

        {/* GOOGLE MAP */}
        <div className="container">
          <div className="col-lg-12 col-sm-12">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248756.13131208712!2d80.04386000580796!3d13.047473316433955!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265ea4f7d3361%3A0x6e61a70b6863d433!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1745042308618!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="map"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        <br />

        {/* FOOTER SECTION */}
        <footer className="rental-footer">
          <div className="footer-container">
            <div>
              <h3>🏍️ RentalShop</h3>
              <p>
                Your trusted rental partner for cars, bikes, and more. Affordable
                prices, flexible plans, and 24/7 support.
              </p>
            </div>
            <div>
              <h3>Quick Links</h3>
              <ul>
                <li><a href="/">Home</a></li>
                <li><a href="/shop">Shop</a></li>
                <li><a href="/rent">Rentals</a></li>
                <li><a href="/contact">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3>Contact Us</h3>
              <p>📍 123 Rental Street, Chennai, India</p>
              <p>📞 +91 98765 43210</p>
              <p>📧 support@rentalshop.com</p>
            </div>
            <div>
              <h3>Stay Updated</h3>
              <p>Subscribe to get exclusive rental offers & updates.</p>
              <div className="newsletter">
                <input type="email" placeholder="Enter your email" />
                <button>Subscribe</button>
              </div>
            </div>
          </div>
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

            @media (max-width: 768px) {
              .rental-footer {
                padding: 40px 15px;
              }
            }
          `}</style>
        </footer>
      </div>
    </>
  );
};

export default Contact;
