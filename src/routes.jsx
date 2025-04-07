// import React, { useState, useEffect, lazy, Suspense } from "react";
// import { Routes, Route, useLocation } from "react-router-dom";
// import TagManager from "react-gtm-module"; // Import GTM module
// import Loader from "./Components/Loader";
// import ScrollToTop from "./Components/ScrollToTop";

// // Lazy-loaded pages
// const HomePage = lazy(() => import("./Pages/HomePage/HomePage"));
// const HomeLoanCalculator = lazy(() =>
//   import("./Pages/Calculator/HomeLoanCalculator")
// );
// const FAQs = lazy(() => import("./Pages/FAQs/FAQs"));
// const ApplyLoan = lazy(() => import("./Pages/ApplyLoan/ApplyLoan"));
// const AboutUs = lazy(() => import("./Pages/AboutUs/AboutUs"));
// const ContactUs = lazy(() => import("./Pages/ContactUs/ContactUs"));
// const Login = lazy(() => import("./Pages/Login and Register/Login"));
// const DigitalService = lazy(() =>
//   import("./Pages/ServicesPages/DigitalService")
// );
// const LowInterestRates = lazy(() =>
//   import("./Pages/ServicesPages/LowInterestRates")
// );
// const InstantApproval = lazy(() =>
//   import("./Pages/ServicesPages/InstantApproval")
// );
// const PersonalizedGuidance = lazy(() =>
//   import("./Pages/ServicesPages/PersonalizedGuidance")
// );
// const FlexibleRepaymentPlans = lazy(() =>
//   import("./Pages/ServicesPages/FlexibleRepaymentPlans")
// );
// const BlogSection = lazy(() => import("./Pages/Blogs/BlogSection"));
// const CibilForm = lazy(() => import("./Pages/KnowYourCIBIL/CibilForm"));
// const LoanApplicationStepper = lazy(() =>
//   import("./Pages/ApplyLoan/ApplyLoanstepper")
// );
// const SingleBlogPage = lazy(() => import("./Pages/Blogs/SingleBlogPage"));

// const AppRoutes = () => {
//   const [loading, setLoading] = useState(false);
//   const location = useLocation();

//   // Define sendMetaEvent function
//   const sendMetaEvent = (eventName, data = {}) => {
//     console.log(`Meta Event: ${eventName}`, data); // Replace with actual meta event implementation
//     // Send event to Meta analytics platform (e.g., Facebook Pixel, if needed)
//   };

//   // Track GTM pageview on route change
//   useEffect(() => {
//     setLoading(true);
//     const timer = setTimeout(() => setLoading(false), 1000); // Loader delay

//     // Push pageview event to GTM
//     TagManager.dataLayer({
//       dataLayer: {
//         event: "pageview",
//         page: location.pathname,
//       },
//     });

//     // Send Meta event on route change (optional)
//     sendMetaEvent("pageview", { path: location.pathname });

//     return () => clearTimeout(timer);
//   }, [location]);

//   return (
//     <>
//       <ScrollToTop />
//       {loading && <Loader />}
//       <Suspense fallback={<Loader />}>
//         <Routes>
//           <Route path="/" element={<HomePage />} />
//           <Route path="/loan-calculator" element={<HomeLoanCalculator />} />
//           <Route path="/faqs" element={<FAQs />} />
//           <Route path="/apply-loan" element={<LoanApplicationStepper />} />
//           <Route path="/about-us" element={<AboutUs />} />
//           <Route path="/contact-us" element={<ContactUs />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/digital-process" element={<DigitalService />} />
//           <Route path="/low-interest-rates" element={<LowInterestRates />} />
//           <Route path="/instant-approval" element={<InstantApproval />} />
//           <Route
//             path="/personalized-guidance"
//             element={<PersonalizedGuidance />}
//           />
//           <Route
//             path="/flexible-repayment-plans"
//             element={<FlexibleRepaymentPlans />}
//           />
//           <Route path="/blogs" element={<BlogSection />} />
//           <Route path="/blogs-single/:id" element={<SingleBlogPage />} />
//           <Route path="/know-your-cibil" element={<CibilForm />} />
//         </Routes>
//       </Suspense>
//     </>
//   );
// };

// export default AppRoutes;

import React, { useState, useEffect, lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import TagManager from "react-gtm-module"; // Import GTM module
import Loader from "./Components/Loader";
import ScrollToTop from "./Components/ScrollToTop";

// Grouping pages that are related
const HomePage = lazy(() => import("./Pages/HomePage/HomePage"));
const ApplyLoan = lazy(() => import("./Pages/ApplyLoan/ApplyLoan"));
const LoanApplicationStepper = lazy(() =>
  import("./Pages/ApplyLoan/ApplyLoanstepper")
);
const Calculator = lazy(() => import("./Pages/Calculator/HomeLoanCalculator"));
const FAQs = lazy(() => import("./Pages/FAQs/FAQs"));
const AboutUs = lazy(() => import("./Pages/AboutUs/AboutUs"));
const ContactUs = lazy(() => import("./Pages/ContactUs/ContactUs"));
const Login = lazy(() => import("./Pages/Login and Register/Login"));
const BlogSection = lazy(() => import("./Pages/Blogs/BlogSection"));
const SingleBlogPage = lazy(() => import("./Pages/Blogs/SingleBlogPage"));
const CibilForm = lazy(() => import("./Pages/KnowYourCIBIL/CibilForm"));
const PrivacyPolicy = lazy(() => import("./Pages/PrivacyPolicy/PrivacyPolicy"));
const LandingPage = lazy(() => import("./Pages/LandingPage/LandingPage"));

// Services grouped together
const Services = {
  DigitalService: lazy(() => import("./Pages/ServicesPages/DigitalService")),
  LowInterestRates: lazy(() =>
    import("./Pages/ServicesPages/LowInterestRates")
  ),
  InstantApproval: lazy(() =>
    import("./Pages/ServicesPages/InstantApproval")
  ),
  PersonalizedGuidance: lazy(() =>
    import("./Pages/ServicesPages/PersonalizedGuidance")
  ),
  FlexibleRepaymentPlans: lazy(() =>
    import("./Pages/ServicesPages/FlexibleRepaymentPlans")
  ),
};

const AppRoutes = () => {
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  // Function to send analytics event
  const sendMetaEvent = (eventName, data = {}) => {
    console.log(`Meta Event: ${eventName}`, data); // Replace with actual analytics implementation
  };

  // Track GTM pageview and avoid unnecessary state updates
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 500); // Reduced loader delay for better UX

    TagManager.dataLayer({
      dataLayer: {
        event: "pageview",
        page: location.pathname,
      },
    });

    sendMetaEvent("pageview", { path: location.pathname });

    return () => clearTimeout(timer);
  }, [location.pathname]); // Changed dependency to avoid unnecessary re-renders

  return (
    <>
      <ScrollToTop />
      {loading && <Loader />}
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/loan-calculator" element={<Calculator />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/apply-loan" element={<LoanApplicationStepper />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/login" element={<Login />} />
          <Route path="/blogs" element={<BlogSection />} />
          <Route path="/blogs-single/:id" element={<SingleBlogPage />} />
          <Route path="/know-your-cibil" element={<CibilForm />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/landing-page" element={<LandingPage />} />

          {/* Services Routes Optimized */}
          <Route path="/digital-process" element={<Services.DigitalService />} />
          <Route path="/low-interest-rates" element={<Services.LowInterestRates />} />
          <Route path="/instant-approval" element={<Services.InstantApproval />} />
          <Route path="/personalized-guidance" element={<Services.PersonalizedGuidance />} />
          <Route path="/flexible-repayment-plans" element={<Services.FlexibleRepaymentPlans />} />
        </Routes>
      </Suspense>
    </>
  );
};

export default AppRoutes;
