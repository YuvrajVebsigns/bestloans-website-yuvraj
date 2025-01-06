import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "./routes";
import Cursor from './Components/Cursor'; // Import the CustomCursor component


function App() {
  return (
    <Router>
      <AppRoutes />
      <Cursor />

    </Router>
  );
}

export default App;
