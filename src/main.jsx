// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import { BrowserRouter as Router } from "react-router-dom"; // Import BrowserRouter
// import "./index.css";
// import App from "./App.jsx";
// import Cursor from "./Components/Cursor"; // Import the CustomCursor component
// import LoanPopup from "./Components/PopUp.jsx";
// import WhatsappButton from "./Components/WhatsappButton.jsx";

// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     <Router> {/* Wrap everything with BrowserRouter */}
//       <App />
//       {/* <Cursor /> */}
//       <LoanPopup />
//       <WhatsappButton
//         phoneNumber="918976288431" // Your WhatsApp number (with country code)
//         message="Hello, I need help with your services." // Optional pre-filled message
//       />
//     </Router>
//   </StrictMode>
// );

import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, useLocation } from "react-router-dom"; // Import useLocation
import TagManager from "react-gtm-module"; // Import GTM module
import "./index.css";
import App from "./App.jsx";
import Cursor from "./Components/Cursor";
import LoanPopup from "./Components/PopUp.jsx";
import WhatsappButton from "./Components/WhatsappButton.jsx";

// Initialize GTM
const tagManagerArgs = {
  gtmId: "GTM-MWT94S4G", // Replace with your GTM ID
};

TagManager.initialize(tagManagerArgs);

// Component to Track Route Changes for GTM
const RouteChangeTracker = () => {
  const location = useLocation();

  useEffect(() => {
    TagManager.dataLayer({
      dataLayer: {
        event: "pageview",
        page: location.pathname,
      },
    });
  }, [location]);

  return null;
};

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Router>
      <RouteChangeTracker /> {/* Track page views */}
      <App />
      {/* <Cursor /> */}
      <LoanPopup />
      <WhatsappButton
        phoneNumber="918976288431"
        message="Hello, I need help with your services."
      />
    </Router>
  </StrictMode>
);
