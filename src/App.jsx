import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "./routes";
import { ToastContainer } from "react-toastify"; 
import "react-toastify/dist/ReactToastify.css"; 
import { useEffect, useRef } from "react";
import { initGA, logPageView } from "../utils/analytics"; 

const options = {
  autoConfig: true,
  debug: true,
};

function App() {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return; // Prevent multiple initializations
    initialized.current = true;

    // Lazy-load Facebook Pixel
    import("react-facebook-pixel").then(({ default: ReactPixel }) => {
      ReactPixel.init("1704793263787679", {}, options);
      ReactPixel.pageView();
    });

    // Initialize Google Analytics 4
    initGA();
    logPageView();
  }, []);

  return (
    <div>
      <AppRoutes />
      <ToastContainer />
    </div>
  );
}

export default App;
