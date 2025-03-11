

// import { BrowserRouter as Router } from "react-router-dom";
// import AppRoutes from "./routes";
// import { ToastContainer, toast } from "react-toastify"; // Import Toastify components
// import "react-toastify/dist/ReactToastify.css"; // Import Toastify CSS

// function App() {
//   return (
//     <div>
//       <AppRoutes />
//       <ToastContainer /> {/* Add the ToastContainer component to display the toasts */}
//     </div>
//   );
// }

// export default App;

// import { BrowserRouter as Router } from "react-router-dom";
// import AppRoutes from "./routes";
// import { ToastContainer } from "react-toastify"; // Import Toastify components
// import "react-toastify/dist/ReactToastify.css"; // Import Toastify CSS
// import ReactPixel from "react-facebook-pixel"; // Import Facebook Pixel
// import { useEffect } from "react";

// const options = {
//   autoConfig: true,
//   debug: true,
// };

// function App() {
//   useEffect(() => {
//     ReactPixel.init("1704793263787679", {}, options); // Replace with your actual Pixel ID
//     ReactPixel.pageView(); // Track page views
//   }, []);

//   return (
//     <div>
//       <AppRoutes />
//       <ToastContainer /> {/* Add the ToastContainer component to display the toasts */}
//     </div>
//   );
// }

// export default App;

import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "./routes";
import { ToastContainer } from "react-toastify"; // Import Toastify components
import "react-toastify/dist/ReactToastify.css"; // Import Toastify CSS
import ReactPixel from "react-facebook-pixel"; // Import Facebook Pixel
import { useEffect } from "react";
import { initGA, logPageView } from "../utils/analytics"; // Import GA4 functions

const options = {
  autoConfig: true,
  debug: true,
};

function App() {
  useEffect(() => {
    // Initialize Facebook Pixel
    ReactPixel.init("1704793263787679", {}, options); // Replace with your actual Pixel ID
    ReactPixel.pageView(); // Track page views

    // Initialize Google Analytics 4 (GA4)
    initGA(); // Initialize GA4 with your tracking ID
    logPageView(); // Track page view
  }, []);

  return (
    <div>
      <AppRoutes />
      <ToastContainer /> {/* Add the ToastContainer component to display the toasts */}
    </div>
  );
}

export default App;

