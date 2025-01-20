import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Cursor from "./Components/Cursor"; // Import the CustomCursor component
import LoanPopup from "./Components/PopUp.jsx";
import WhatsappButton from "./Components/WhatsappButton.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>

    <App />
    {/* <Cursor /> */}
    <LoanPopup />
    <WhatsappButton 
        phoneNumber="918329005933" // Your WhatsApp number (with country code)
        message="Hello, I need help with your services." // Optional pre-filled message
      />
  </StrictMode>
);
