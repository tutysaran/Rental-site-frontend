// App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components
import Home from "./Component/Homepage/Home";
import SHOP from "./Component/Contact.js/Contact";
import Owl from "./Component/Contact.js/Owl";
import Rentals from "./Component/Customcard/Customcard";
import DetailsPage from "./Component/DetailsPage/DetailsPage";
import BookedPage from "./Component/BookedPage/BookedPage"; // ✅ create this page

function App() {
  return (
    <Router>
      <Routes>
        {/* Default route */}
        <Route path="/" element={<Home />} />

        {/* Other pages */}
        <Route path="/contact" element={<SHOP />} />
        <Route path="/owl" element={<Owl />} />
        <Route path="/customcard" element={<Rentals />} />

        {/* Details + Booked */}
        <Route path="/DetailsPage/:id" element={<DetailsPage />} /> {/* ✅ for product details */}
        <Route path="/booked" element={<BookedPage />} /> {/* ✅ for booked list */}
      </Routes>
    </Router>
  );
}

export default App;
