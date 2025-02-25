

// import React, { useState, useEffect } from "react";
// import { Routes, Route, useLocation } from "react-router-dom";
// import HomePage from "./Pages/HomePage/HomePage";
// import HomeLoanCalculator from "./Pages/Calculator/HomeLoanCalculator";
// import FAQs from "./Pages/FAQs/FAQs";
// import ApplyLoan from "./Pages/ApplyLoan/ApplyLoan";
// import AboutUs from "./Pages/AboutUs/AboutUs";
// import ContactUs from "./Pages/ContactUs/ContactUs";
// import Loader from "./Components/Loader"; // Import the Loader component
// import Login from "./Pages/Login and Register/Login";
// import DigitalService from "./Pages/ServicesPages/DigitalService";
// import LowInterestRates from "./Pages/ServicesPages/LowInterestRates";
// import InstantApproval from "./Pages/ServicesPages/InstantApproval";
// import PersonalizedGuidance from "./Pages/ServicesPages/PersonalizedGuidance";
// import FlexibleRepaymentPlans from "./Pages/ServicesPages/FlexibleRepaymentPlans";
// import BlogSection from "./Pages/Blogs/BlogSection";
// import CibilForm from "./Pages/KnowYourCIBIL/CibilForm";
// import LoanApplicationStepper from "./Pages/ApplyLoan/ApplyLoanstepper";
// import ScrollToTop from "./Components/ScrollToTop";

// const AppRoutes = () => {
//   const [loading, setLoading] = useState(false);
//   const location = useLocation();

//   useEffect(() => {
//     setLoading(true);
//     const timer = setTimeout(() => setLoading(false), 1000); // Adjust delay for smoother effect
//     return () => clearTimeout(timer);
//   }, [location]);

//   return (
//     <>
//       <ScrollToTop /> {/* Add ScrollToTop here */}
//       {loading && <Loader />}
//       <Routes>
//         <Route path="/" element={<HomePage />} />
//         <Route path="/loan-calculator" element={<HomeLoanCalculator />} />
//         <Route path="/faqs" element={<FAQs />} />
//         <Route path="/apply-loan" element={<LoanApplicationStepper />} />
//         <Route path="/about-us" element={<AboutUs />} />
//         <Route path="/contact-us" element={<ContactUs />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/digital-process" element={<DigitalService />} />
//         <Route path="/low-interest-rates" element={<LowInterestRates />} />
//         <Route path="/instant-approval" element={<InstantApproval />} />
//         <Route path="/personalized-guidance" element={<PersonalizedGuidance />} />
//         <Route path="/flexible-repayment-plans" element={<FlexibleRepaymentPlans />} />
//         <Route path="/blogs" element={<BlogSection />} />
//         <Route path="/know-your-cibil" element={<CibilForm />} />
//       </Routes>
//     </>
//   );
// };

// export default AppRoutes;

import React, { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import TagManager from "react-gtm-module"; // Import GTM module
import HomePage from "./Pages/HomePage/HomePage";
import HomeLoanCalculator from "./Pages/Calculator/HomeLoanCalculator";
import FAQs from "./Pages/FAQs/FAQs";
import ApplyLoan from "./Pages/ApplyLoan/ApplyLoan";
import AboutUs from "./Pages/AboutUs/AboutUs";
import ContactUs from "./Pages/ContactUs/ContactUs";
import Loader from "./Components/Loader"; 
import Login from "./Pages/Login and Register/Login";
import DigitalService from "./Pages/ServicesPages/DigitalService";
import LowInterestRates from "./Pages/ServicesPages/LowInterestRates";
import InstantApproval from "./Pages/ServicesPages/InstantApproval";
import PersonalizedGuidance from "./Pages/ServicesPages/PersonalizedGuidance";
import FlexibleRepaymentPlans from "./Pages/ServicesPages/FlexibleRepaymentPlans";
import BlogSection from "./Pages/Blogs/BlogSection";
import CibilForm from "./Pages/KnowYourCIBIL/CibilForm";
import LoanApplicationStepper from "./Pages/ApplyLoan/ApplyLoanstepper";
import ScrollToTop from "./Components/ScrollToTop";

const AppRoutes = () => {
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  // Track GTM pageview on route change
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 1000); // Loader delay

    // Push pageview event to GTM
    TagManager.dataLayer({
      dataLayer: {
        event: "pageview",
        page: location.pathname,
      },
    });

    return () => clearTimeout(timer);
  }, [location]);

  return (
    <>
      <ScrollToTop />
      {loading && <Loader />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/loan-calculator" element={<HomeLoanCalculator />} />
        <Route path="/faqs" element={<FAQs />} />
        <Route path="/apply-loan" element={<LoanApplicationStepper />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/login" element={<Login />} />
        <Route path="/digital-process" element={<DigitalService />} />
        <Route path="/low-interest-rates" element={<LowInterestRates />} />
        <Route path="/instant-approval" element={<InstantApproval />} />
        <Route path="/personalized-guidance" element={<PersonalizedGuidance />} />
        <Route path="/flexible-repayment-plans" element={<FlexibleRepaymentPlans />} />
        <Route path="/blogs" element={<BlogSection />} />
        <Route path="/know-your-cibil" element={<CibilForm />} />
      </Routes>
    </>
  );
};

export default AppRoutes;
