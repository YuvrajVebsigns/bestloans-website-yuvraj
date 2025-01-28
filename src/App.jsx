// import { BrowserRouter as Router } from "react-router-dom";
// import AppRoutes from "./routes";

// function App() {
//   return (
//     <Router>
//       <AppRoutes />
//     </Router>
//   );
// }

// export default App;

import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "./routes";
import { ToastContainer, toast } from "react-toastify"; // Import Toastify components
import "react-toastify/dist/ReactToastify.css"; // Import Toastify CSS

function App() {
  // Example toast notification on app load
  // toast.success("Welcome to the app!");

  return (
    <Router>
      <AppRoutes />
      <ToastContainer /> {/* Add the ToastContainer component to display the toasts */}
    </Router>
  );
}

export default App;
