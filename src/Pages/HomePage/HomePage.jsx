// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom"; // Import the hook
// import { ChevronsRight } from "lucide-react";
// import Header from "../../Components/Header";
// import WelcomePage from "../HomePage/WelcomePage";
// import HomeBanner from "../HomePage/HomeBanner";
// import Footer from "../../Components/Footer";
// import HomeCards from "../HomePage/HomeCards";
// import OurWorkingProcess from "../HomePage/OurWorkingProcess ";
// import WhyChooseBL from "./WhyChooseBL";
// import Testimonial from "./Testimonial";
// import ApplyLoanBanner from "../../Components/ApplyLoanBanner";
// import BanksSlider from "../../Components/BanksSlider";
// import ComparisonCharts from "./ComparisionCharts";
// import CreditReport from "./CreditReport";
// import BLBlogSection from "./BLBlogSection";
// import SEO from "../../Components/SEO";
// import { sendMetaEvent } from "../../../utils/metaEvent";

// const HomePage = () => {
//   const [currentText, setCurrentText] = useState(0);
//   const [isFirstTextVisible, setIsFirstTextVisible] = useState(true);
//   const [isSecondTextVisible, setIsSecondTextVisible] = useState(true);
//   const navigate = useNavigate(); // Get the navigate function

//   useEffect(() => {
//     const textChangeInterval = setInterval(() => {
//       setCurrentText((prevText) => (prevText + 1) % 2); // Switch text every 4 seconds
//       setIsFirstTextVisible(false); // Hide first text before animation
//       setIsSecondTextVisible(false); // Hide second text before animation

//       // Delay the visibility changes to trigger the animation
//       setTimeout(() => {
//         setIsFirstTextVisible(true); // Show the first text after animation duration
//       }, 1000); // Delay to match animation duration

//       setTimeout(() => {
//         setIsSecondTextVisible(true); // Show the second text after first text animation
//       }, 2000); // Delay for the second animation
//     }, 5000); // Change text every 4 seconds

//     return () => clearInterval(textChangeInterval); // Cleanup on component unmount
//   }, []);

//   const getText = (index) => {
//     switch (index) {
//       case 0:
//         return (
//           <>
//             <h1
//               className={`text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mt-[5px] opacity-0 ${
//                 isFirstTextVisible ? "animate-slideDown" : ""
//               }`}
//             >
//               {/* Personal Loans To */}
//               Best Loans
//             </h1>
//             <h1
//               className={`text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mt-[5px] opacity-0 ${
//                 isSecondTextVisible ? "animate-slideUp" : ""
//               }`}
//             >
//               Affordable Home Loans in India
//             </h1>
//           </>
//         );
//       case 1:
//         return (
//           <>
//             <h1
//               className={`text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mt-[5px] opacity-0 ${
//                 isFirstTextVisible ? "animate-slideDown" : ""
//               }`}
//             >
//               Digital, Quick & Easy
//             </h1>
//             <h1
//               className={`text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mt-[5px] opacity-0 ${
//                 isSecondTextVisible ? "animate-slideUp" : ""
//               }`}
//             >
//               At 8.15% Interest
//             </h1>
//           </>
//         );

//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="font-helvetica text-[18px]">
//       {/* ✅ Add SEO Component */}
//       <SEO
//         title="Best Home Loans in India - Compare & Apply Online | BestLoans"
//         description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
//         keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
//         canonical="https://bestloans.co.in/"
//       />
//       <Header />
//       <div className="relative h-[110vh] mt-[80px] sm:mt-[120px] md:mt-[175px]">
//         <video
//           autoPlay
//           loop
//           muted
//           className="absolute top-0 left-0 w-full h-full object-cover z-[-1]"
//           src="/assets/HomePage/BLLoanVideo.mp4"
//         ></video>

//         <div className="absolute top-0 left-0 w-full h-full bg-black opacity-50 z-[-1]" />

//         <div className="relative z-10 mt-[-50px] text-white flex flex-col justify-center items-center h-full">
//           <div className="text-center">
//             <p className=" text-sm sm:text-base md:text-lg">
//               Best Loans For{" "}
//               <span className="text-blue-400">Bright Futures</span>
//             </p>

//             {/* Animated Title */}
//             {getText(currentText)}
//           </div>

//           <div className="mt-6 flex flex-col sm:flex-row sm:gap-6 gap-4 items-center justify-center">
//             <button
//               onClick={() => {
//                 // ✅ Send Meta CAPI event when the user clicks the button
//                 sendMetaEvent(
//                   "Apply Loan Clicked",
//                   localStorage.getItem("applicant_email"),
//                   localStorage.getItem("applicant_mobile")
//                 );

//                 navigate("/apply-loan");
//               }}
//               className="bg-white gap-[4px] text-[#33315B] px-4 sm:px-6 py-2 font-semibold hover:bg-[#33315B] hover:text-white h-[45px] sm:h-[55px] w-[180px] sm:w-[225px] flex items-center justify-center space-x-2"
//             >
//               <span className="text-[12px] sm:text-[14px]">APPLY FOR LOAN</span>
//               <span className="font-extralight opacity-50">|</span>
//               <ChevronsRight className="w-4 h-4 sm:w-5 sm:h-5" />
//             </button>

//             {/* <button className="flex text-[#00CDE5] items-center gap-2 border-2 border-[#00CDE5] rounded-full w-[55px] h-[55px] p-0 justify-center hover:bg-[#00CDE5] hover:text-white transition">
//               ▶
//             </button>

//             <span className="ml-[-12px] text-sm sm:text-base md:text-lg uppercase tracking-wider font-semibold">
//               Award Winning
//             </span> */}
//           </div>
//         </div>
//       </div>
//       <WelcomePage />
//       <CreditReport />
//       <HomeBanner />
//       <HomeCards />
//       <BLBlogSection />
//       <OurWorkingProcess />
//       <WhyChooseBL />
//       <Testimonial />
//       <ApplyLoanBanner />
//       <ComparisonCharts />
//       <BanksSlider />
//       <Footer />
//     </div>
//   );
// };

// export default HomePage;

import React, { useState, useEffect, useCallback, lazy, Suspense } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronsRight } from "lucide-react";
import Header from "../../Components/Header";
import HomeBanner from "../HomePage/HomeBanner";
import Footer from "../../Components/Footer";
import OurWorkingProcess from "../HomePage/OurWorkingProcess ";
import ApplyLoanBanner from "../../Components/ApplyLoanBanner";
import BanksSlider from "../../Components/BanksSlider";
import CreditReport from "./CreditReport";
import SEO from "../../Components/SEO";
import { sendMetaEvent } from "../../../utils/metaEvent";
import { toast } from "react-toastify";

// ✅ Lazy-load heavy components
const HomeCards = lazy(() => import("./HomeCards"));
const WelcomePage = lazy(() => import("./WelcomePage"));
const WhyChooseBL = lazy(() => import("./WhyChooseBL"));
const Testimonial = lazy(() => import("./Testimonial"));
const BLBlogSection = lazy(() => import("./BLBlogSection"));
const ComparisonCharts = lazy(() => import("./ComparisionCharts"));

const HomePage = () => {
  const [textState, setTextState] = useState({
    currentText: 0,
    isFirstTextVisible: true,
    isSecondTextVisible: true,
  });

  const navigate = useNavigate();

  useEffect(() => {
    const textChangeInterval = setInterval(() => {
      setTextState((prevState) => ({
        currentText: (prevState.currentText + 1) % 2,
        isFirstTextVisible: false,
        isSecondTextVisible: false,
      }));

      setTimeout(() => {
        setTextState((prevState) => ({
          ...prevState,
          isFirstTextVisible: true,
        }));
      }, 1000);

      setTimeout(() => {
        setTextState((prevState) => ({
          ...prevState,
          isSecondTextVisible: true,
        }));
      }, 2000);
    }, 5000);

    return () => clearInterval(textChangeInterval);
  }, []);

  const handleApplyLoan = () => {
    const email = localStorage.getItem("applicant_email");
    const jwtToken = localStorage.getItem("jwt_token");
    const publicId = localStorage.getItem("public_id");

    if (email && jwtToken && publicId) {
      sendMetaEvent(
        "Apply Loan Clicked",
        email,
        localStorage.getItem("applicant_mobile")
      );
      navigate("/apply-loan");
    } else {
      toast.warn("Please login or register first before accessing the Apply Loan page.");
    }
  };

  // ✅ Optimize getText with useCallback
  const getText = useCallback(
    (index) => {
      const texts = [
        {
          first: "Best Loans",
          second: "Affordable Home Loans in India",
        },
        {
          first: "Digital, Quick & Easy",
          second: "At 8.15% Interest",
        },
      ];

      return (
        <>
          <h1
            className={`text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mt-[5px] opacity-0 ${
              textState.isFirstTextVisible ? "animate-slideDown" : ""
            }`}
          >
            {texts[index]?.first}
          </h1>
          <h1
            className={`text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mt-[5px] opacity-0 ${
              textState.isSecondTextVisible ? "animate-slideUp" : ""
            }`}
          >
            {texts[index]?.second}
          </h1>
        </>
      );
    },
    [textState]
  );

  return (
    <div className="font-helvetica text-[18px]">
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />
      <Header />

      {/* ✅ Optimize Video */}
      <div className="relative h-[110vh] mt-[80px] sm:mt-[120px] md:mt-[175px]">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover z-[-1]"
          src="/assets/HomePage/BLLoanVideo.mp4"
        ></video>

        <div className="absolute top-0 left-0 w-full h-full bg-black opacity-50 z-[-1]" />

        <div className="relative z-10 mt-[-50px] text-white flex flex-col justify-center items-center h-full">
          <div className="text-center">
            <p className="text-sm sm:text-base md:text-lg">
              Best Loans For{" "}
              <span className="text-blue-400">Bright Futures</span>
            </p>

            {/* Animated Title */}
            {getText(textState.currentText)}
          </div>

          <div className="mt-6 flex flex-col sm:flex-row sm:gap-6 gap-4 items-center justify-center">
            <button
              onClick={handleApplyLoan}
              className="bg-white gap-[4px] text-[#33315B] px-4 sm:px-6 py-2 font-semibold hover:bg-[#33315B] hover:text-white h-[45px] sm:h-[55px] w-[180px] sm:w-[225px] flex items-center justify-center space-x-2"
            >
              <span className="text-[12px] sm:text-[14px]">APPLY FOR LOAN</span>
              <span className="font-extralight opacity-50">|</span>
              <ChevronsRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* ✅ Lazy-loaded Components */}
      <Suspense fallback={<div>Loading...</div>}>
        <WelcomePage />
        <CreditReport />
        <HomeBanner />
        <HomeCards />
        <BLBlogSection />
        <OurWorkingProcess />
        <WhyChooseBL />
        <Testimonial />
        <ApplyLoanBanner />
        <ComparisonCharts />
      </Suspense>

      <BanksSlider />
      <Footer />
    </div>
  );
};

export default HomePage;
