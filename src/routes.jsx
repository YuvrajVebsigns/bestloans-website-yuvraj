// import React from 'react';
// import { Routes, Route } from 'react-router-dom';
// import HomePage from './Pages/HomePage/HomePage';
// import HomeLoanCalculator from './Pages/Calculator/HomeLoanCalculator';
// import FAQs from './Pages/FAQs/FAQs';
// import ApplyLoan from './Pages/ApplyLoan/ApplyLoan';
// import AboutUs from './Pages/AboutUs/AboutUs';
// import ContactUs from './Pages/ContactUs/ContactUs';

// const AppRoutes = () => {
//   return (
//     <Routes>
//       <Route path="/" element={<HomePage />} />
//       <Route path="/loan-calculator" element={<HomeLoanCalculator />} />
//       <Route path="/faqs" element={<FAQs />} />
//       <Route path="/apply-loan" element={<ApplyLoan />} />
//       <Route path="/about-us" element={<AboutUs />} />
//       <Route path="/contact-us" element={<ContactUs />} />
//     </Routes>
//   );
// };

// export default AppRoutes;

import React, { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import HomePage from "./Pages/HomePage/HomePage";
import HomeLoanCalculator from "./Pages/Calculator/HomeLoanCalculator";
import FAQs from "./Pages/FAQs/FAQs";
import ApplyLoan from "./Pages/ApplyLoan/ApplyLoan";
import AboutUs from "./Pages/AboutUs/AboutUs";
import ContactUs from "./Pages/ContactUs/ContactUs";
import Loader from "./Components/Loader"; // Import the Loader component
import Login from "./Pages/Login and Register/Login";

const AppRoutes = () => {
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 1000); // Adjust delay for smoother effect
    return () => clearTimeout(timer);
  }, [location]);

  return (
    <>
      {loading && <Loader />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/loan-calculator" element={<HomeLoanCalculator />} />
        <Route path="/faqs" element={<FAQs />} />
        <Route path="/apply-loan" element={<ApplyLoan />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  );
};

export default AppRoutes;
