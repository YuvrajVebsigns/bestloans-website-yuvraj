// import { StrictMode, useEffect, useState } from "react";
// import { createRoot } from "react-dom/client";
// import { BrowserRouter as Router, useLocation } from "react-router-dom";
// import { HelmetProvider } from "react-helmet-async"; // Import HelmetProvider
// import TagManager from "react-gtm-module";
// import ReactPixel from "react-facebook-pixel"; // Import Facebook Pixel
// import { initGA, logPageView } from "../utils/analytics.js"; // Import GA4 functions
// import "./index.css";
// import App from "./App.jsx";
// import LoanPopup from "./Components/PopUp.jsx";
// import CibilPopup from "./Components/CIBILPopup.jsx";
// import WhatsappButton from "./Components/WhatsappButton.jsx";

// // Google Tag Manager initialization
// const tagManagerArgs = {
//   gtmId: "GTM-MWT94S4G", // Replace with your GTM ID
// };

// TagManager.initialize(tagManagerArgs);

// const RouteChangeTracker = () => {
//   const location = useLocation();

//   useEffect(() => {
//     // Track page views in Google Tag Manager
//     TagManager.dataLayer({
//       dataLayer: {
//         event: "pageview",
//         page: location.pathname,
//       },
//     });

//     // Track page views in Facebook Pixel
//     ReactPixel.pageView();

//     // Track page views in GA4 (Google Analytics)
//     logPageView(); // Calls GA4 page view logging
//   }, [location]);

//   return null;
// };

// const PopupController = () => {
//   const [showLoanPopup, setShowLoanPopup] = useState(true);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setShowLoanPopup((prev) => !prev);
//     }, 60000);

//     return () => clearTimeout(timer);
//   }, [showLoanPopup]);

//   return showLoanPopup ? (
//     <LoanPopup isVisible={true} onClose={() => setShowLoanPopup(false)} />
//   ) : (
//     <CibilPopup isVisible={true} onClose={() => setShowLoanPopup(true)} />
//   );
// };

// // Initialize Facebook Pixel (before rendering)
// ReactPixel.init("1704793263787679", {}, { autoConfig: true, debug: true });

// // Initialize Google Analytics 4 (before rendering)
// initGA(); // Initialize GA4 with your Tracking ID

// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     <HelmetProvider>
//       <Router>
//         <RouteChangeTracker /> {/* Track Route Changes */}
//         <App />
//         <PopupController />
//         <WhatsappButton
//           phoneNumber="918484032156"
//           message="Hello, I need help with your services."
//         />
//       </Router>
//     </HelmetProvider>
//   </StrictMode>
// );


import { StrictMode, useEffect, useState, useRef, useMemo } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async"; 
import TagManager from "react-gtm-module";
import ReactPixel from "react-facebook-pixel"; 
import { initGA, logPageView } from "../utils/analytics.js"; 
import "./index.css";
import App from "./App.jsx";
import LoanPopup from "./Components/PopUp.jsx";
import CibilPopup from "./Components/CIBILPopup.jsx";
import WhatsappButton from "./Components/WhatsappButton.jsx";

// Initialize Facebook Pixel only once
ReactPixel.init("1704793263787679", {}, { autoConfig: true, debug: true });

// Initialize Google Analytics 4 (before rendering)
initGA();

const RouteChangeTracker = () => {
  const location = useLocation();
  const prevPathname = useRef(null);

  useEffect(() => {
    if (prevPathname.current === location.pathname) return;
    prevPathname.current = location.pathname;

    // Google Tag Manager Tracking
    TagManager.dataLayer({
      dataLayer: {
        event: "pageview",
        page: location.pathname,
      },
    });

    // Facebook Pixel & GA4 Tracking
    ReactPixel.pageView();
    logPageView();
  }, [location.pathname]); // Optimized dependency

  return null;
};

const PopupController = () => {
  const [showLoanPopup, setShowLoanPopup] = useState(true);
  const popupRef = useRef(null);

  useEffect(() => {
    popupRef.current = setTimeout(() => {
      setShowLoanPopup((prev) => !prev);
    }, 60000);

    return () => clearTimeout(popupRef.current);
  }, [showLoanPopup]);

  return showLoanPopup ? (
    <LoanPopup isVisible={true} onClose={() => setShowLoanPopup(false)} />
  ) : (
    <CibilPopup isVisible={true} onClose={() => setShowLoanPopup(true)} />
  );
};

const AppWrapper = () => {
  return (
    <Router>
      <RouteChangeTracker />
      <App />
      <PopupController />
      <WhatsappButton
        phoneNumber="918484032156"
        message="Hello, I need help with your services."
      />
    </Router>
  );
};

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HelmetProvider>
      <AppWrapper />
    </HelmetProvider>
  </StrictMode>
);
