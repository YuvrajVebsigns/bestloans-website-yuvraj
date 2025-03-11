



// import { StrictMode, useEffect, useState } from "react";
// import { createRoot } from "react-dom/client";
// import { BrowserRouter as Router, useLocation } from "react-router-dom";
// import { HelmetProvider } from "react-helmet-async"; // Import HelmetProvider
// import TagManager from "react-gtm-module";
// import "./index.css";
// import App from "./App.jsx";
// import LoanPopup from "./Components/PopUp.jsx";
// import CibilPopup from "./Components/CIBILPopup.jsx";
// import WhatsappButton from "./Components/WhatsappButton.jsx";

// const tagManagerArgs = {
//   gtmId: "GTM-MWT94S4G",
// };

// TagManager.initialize(tagManagerArgs);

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

// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     <HelmetProvider>
//       <Router>
//         <RouteChangeTracker />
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


// import { StrictMode, useEffect, useState } from "react";
// import { createRoot } from "react-dom/client";
// import { BrowserRouter as Router, useLocation } from "react-router-dom";
// import { HelmetProvider } from "react-helmet-async"; // Import HelmetProvider
// import TagManager from "react-gtm-module";
// import ReactPixel from "react-facebook-pixel"; // Import Facebook Pixel
// import "./index.css";
// import App from "./App.jsx";
// import LoanPopup from "./Components/PopUp.jsx";
// import CibilPopup from "./Components/CIBILPopup.jsx";
// import WhatsappButton from "./Components/WhatsappButton.jsx";

// const tagManagerArgs = {
//   gtmId: "GTM-MWT94S4G",
// };

// TagManager.initialize(tagManagerArgs);

// const RouteChangeTracker = () => {
//   const location = useLocation();

//   useEffect(() => {
//     TagManager.dataLayer({
//       dataLayer: {
//         event: "pageview",
//         page: location.pathname,
//       },
//     });

//     // Track page views in Facebook Pixel as well
//     ReactPixel.pageView();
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

// // Facebook Pixel Initialization (before rendering)
// ReactPixel.init("1704793263787679", {}, { autoConfig: true, debug: true });

// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     <HelmetProvider>
//       <Router>
//         <RouteChangeTracker />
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

import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async"; // Import HelmetProvider
import TagManager from "react-gtm-module";
import ReactPixel from "react-facebook-pixel"; // Import Facebook Pixel
import { initGA, logPageView } from "../utils/analytics.js"; // Import GA4 functions
import "./index.css";
import App from "./App.jsx";
import LoanPopup from "./Components/PopUp.jsx";
import CibilPopup from "./Components/CIBILPopup.jsx";
import WhatsappButton from "./Components/WhatsappButton.jsx";

// Google Tag Manager initialization
const tagManagerArgs = {
  gtmId: "GTM-MWT94S4G", // Replace with your GTM ID
};

TagManager.initialize(tagManagerArgs);

const RouteChangeTracker = () => {
  const location = useLocation();

  useEffect(() => {
    // Track page views in Google Tag Manager
    TagManager.dataLayer({
      dataLayer: {
        event: "pageview",
        page: location.pathname,
      },
    });

    // Track page views in Facebook Pixel
    ReactPixel.pageView();

    // Track page views in GA4 (Google Analytics)
    logPageView(); // Calls GA4 page view logging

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

// Initialize Facebook Pixel (before rendering)
ReactPixel.init("1704793263787679", {}, { autoConfig: true, debug: true });

// Initialize Google Analytics 4 (before rendering)
initGA(); // Initialize GA4 with your Tracking ID

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HelmetProvider>
      <Router>
        <RouteChangeTracker /> {/* Track Route Changes */}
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

