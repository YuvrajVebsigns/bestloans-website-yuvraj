

// import { StrictMode, useEffect } from "react";
// import { createRoot } from "react-dom/client";
// import { BrowserRouter as Router, useLocation } from "react-router-dom"; // Import useLocation
// import TagManager from "react-gtm-module"; // Import GTM module
// import "./index.css";
// import App from "./App.jsx";
// import Cursor from "./Components/Cursor";
// import LoanPopup from "./Components/PopUp.jsx";
// import WhatsappButton from "./Components/WhatsappButton.jsx";
// import CibilPopup from "./Components/CIBILPopup.jsx";

// // Initialize GTM
// const tagManagerArgs = {
//   gtmId: "GTM-MWT94S4G", // Replace with your GTM ID
// };

// TagManager.initialize(tagManagerArgs);

// // Component to Track Route Changes for GTM
// const RouteChangeTracker = () => {
//   const location = useLocation();

//   useEffect(() => {
//     TagManager.dataLayer({
//       dataLayer: {
//         event: "pageview",
//         page: location.pathname,
//       },
//     });
//   }, [location]);

//   return null;
// };

// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     <Router>
//       <RouteChangeTracker /> {/* Track page views */}
//       <App />
//       {/* <Cursor /> */}
//       <LoanPopup />
//       <CibilPopup />
//       <WhatsappButton
//         phoneNumber="918484032156"
//         message="Hello, I need help with your services."
//       />
//     </Router>
//   </StrictMode>
// );

// import { StrictMode, useEffect, useState } from "react";
// import { createRoot } from "react-dom/client";
// import { BrowserRouter as Router, useLocation } from "react-router-dom"; // Import useLocation
// import TagManager from "react-gtm-module"; // Import GTM module
// import "./index.css";
// import App from "./App.jsx";
// import LoanPopup from "./Components/PopUp.jsx";
// import CibilPopup from "./Components/CIBILPopup.jsx";
// import WhatsappButton from "./Components/WhatsappButton.jsx";

// // Initialize GTM
// const tagManagerArgs = {
//   gtmId: "GTM-MWT94S4G", // Replace with your GTM ID
// };

// TagManager.initialize(tagManagerArgs);

// // Component to Track Route Changes for GTM
// const RouteChangeTracker = () => {
//   const location = useLocation();

//   useEffect(() => {
//     TagManager.dataLayer({
//       dataLayer: {
//         event: "pageview",
//         page: location.pathname,
//       },
//     });
//   }, [location]);

//   return null;
// };

// // Popup Controller to alternate between LoanPopup and CibilPopup
// const PopupController = () => {
//   const [showLoanPopup, setShowLoanPopup] = useState(true); // LoanPopup appears first

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setShowLoanPopup((prev) => !prev); // Toggle between LoanPopup and CibilPopup
//     }, 60000); // 1-minute delay before switching

//     return () => clearTimeout(timer);
//   }, [showLoanPopup]);

//   return showLoanPopup ? (
//     <LoanPopup isVisible={true} onClose={() => setShowLoanPopup(false)} />
//   ) : (
//     <CibilPopup isVisible={true} onClose={() => setShowLoanPopup(true)} />
//   );
// };


// // Render the App
// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     <Router>
//       <RouteChangeTracker /> {/* Track page views */}
//       <App />
//       <PopupController /> {/* Manages alternating popups */}
//       <WhatsappButton
//         phoneNumber="918484032156"
//         message="Hello, I need help with your services."
//       />
//     </Router>
//   </StrictMode>
// );

import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async"; // Import HelmetProvider
import TagManager from "react-gtm-module";
import "./index.css";
import App from "./App.jsx";
import LoanPopup from "./Components/PopUp.jsx";
import CibilPopup from "./Components/CIBILPopup.jsx";
import WhatsappButton from "./Components/WhatsappButton.jsx";

const tagManagerArgs = {
  gtmId: "GTM-MWT94S4G",
};

TagManager.initialize(tagManagerArgs);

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

const PopupController = () => {
  const [showLoanPopup, setShowLoanPopup] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoanPopup((prev) => !prev);
    }, 60000);

    return () => clearTimeout(timer);
  }, [showLoanPopup]);

  return showLoanPopup ? (
    <LoanPopup isVisible={true} onClose={() => setShowLoanPopup(false)} />
  ) : (
    <CibilPopup isVisible={true} onClose={() => setShowLoanPopup(true)} />
  );
};

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HelmetProvider>
      <Router>
        <RouteChangeTracker />
        <App />
        <PopupController />
        <WhatsappButton
          phoneNumber="918484032156"
          message="Hello, I need help with your services."
        />
      </Router>
    </HelmetProvider>
  </StrictMode>
);

