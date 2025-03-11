// import React, { useState, useEffect } from "react";
// import Header from "../Components/Header";
// import { ChevronsRight } from "lucide-react";

// const HomePage = () => {
//   const [currentText, setCurrentText] = useState(0);

//   useEffect(() => {
//     // Change text every 8 seconds (adjust this to fit your timing)
//     const textChangeInterval = setInterval(() => {
//       setCurrentText((prevText) => (prevText + 1) % 3); // Loop through 3 texts
//     }, 4000); // Adjust the interval timing as per the animation duration

//     // Cleanup the interval when the component unmounts
//     return () => clearInterval(textChangeInterval);
//   }, []);

//   const getText = (index) => {
//     switch (index) {
//       case 0:
//         return (
//           <>
//             <h1 className="text-7xl font-bold animate-slideDown delay-1000">
//               Personal Loans To
//             </h1>
//             <h1 className="text-7xl font-bold mt-[5px] animate-slideUp delay-2000">
//               Fulfill Your Dreams
//             </h1>
//           </>
//         );
//       case 1:
//         return (
//           <>
//             <h1 className="text-7xl font-bold animate-slideDown delay-1000">
//               Start Your Journey Today
//             </h1>
//             <h1 className="text-7xl font-bold mt-[5px] animate-slideUp delay-2000">
//               Achieve Your Goals
//             </h1>
//           </>
//         );
//       case 2:
//         return (
//           <>
//             <h1 className="text-7xl font-bold animate-slideDown delay-1000">
//               Transform Your Future Now
//             </h1>
//             <h1 className="text-7xl font-bold mt-[5px] animate-slideUp delay-2000">
//               Begin Your Success Story
//             </h1>
//           </>
//         );
//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="font-helvetica">
//       <div className="relative h-[110vh]">
//         {/* Background Video */}
//         <video
//           autoPlay
//           loop
//           muted
//           className="absolute top-0 left-0 w-full h-full object-cover z-[-1]"
//           src="/src/assets/HomePage/SpaceVideo.mp4"
//         ></video>

//         <Header />
//         {/* Dark Overlay */}
//         <div className="absolute top-0 left-0 w-full h-full bg-black opacity-50 z-[-1]" />

//         {/* Content */}
//         <div className="relative z-10 mt-[-50px] text-white flex flex-col justify-center items-center h-full">
//           {/* Text Section */}
//           <div className="text-center">
//             <p className="mt-4 text-base">
//               Smart Loans For{" "}
//               <span className="text-blue-400">Bright Futures</span>
//             </p>

//             {/* Animated Title */}
//             {getText(currentText)}
//           </div>

//           {/* Buttons */}
//           <div className="mt-6 flex items-center gap-6">
//             {/* Apply Button */}
//             <button className="bg-[#00CDE5] gap-[4px] text-white px-6 py-2 font-semibold hover:bg-[#00c3e3] h-[55px] w-[225px] flex items-center justify-center space-x-2">
//               <span className="text-[14px]">APPLY FOR LOAN</span>
//               <span className="font-extralight opacity-50">|</span>
//               <ChevronsRight className="w-5 h-5 text-white" />
//             </button>

//             {/* Play Button */}
//             <button className="flex items-center gap-2 border-2 border-white rounded-full p-4 hover:bg-white hover:text-black transition">
//               ▶
//             </button>

//             {/* Award Label */}
//             <span className="ml-2 text-sm uppercase tracking-wider">
//               Award Winning
//             </span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HomePage;

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // Import the hook
import { ChevronsRight } from "lucide-react";
import Header from "../../Components/Header";
import WelcomePage from "../HomePage/WelcomePage";
import HomeBanner from "../HomePage/HomeBanner";
import Footer from "../../Components/Footer";
import HomeCards from "../HomePage/HomeCards";
import OurWorkingProcess from "../HomePage/OurWorkingProcess ";
import WhyChooseBL from "./WhyChooseBL";
import Testimonial from "./Testimonial";
import ApplyLoanBanner from "../../Components/ApplyLoanBanner";
import BanksSlider from "../../Components/BanksSlider";
import ComparisonCharts from "./ComparisionCharts";
import CreditReport from "./CreditReport";
import BLBlogSection from "./BLBlogSection";
import SEO from "../../Components/SEO";
import { sendMetaEvent } from "../../../utils/metaEvent";

const HomePage = () => {
  const [currentText, setCurrentText] = useState(0);
  const [isFirstTextVisible, setIsFirstTextVisible] = useState(true);
  const [isSecondTextVisible, setIsSecondTextVisible] = useState(true);
  const navigate = useNavigate(); // Get the navigate function

  useEffect(() => {
    const textChangeInterval = setInterval(() => {
      setCurrentText((prevText) => (prevText + 1) % 2); // Switch text every 4 seconds
      setIsFirstTextVisible(false); // Hide first text before animation
      setIsSecondTextVisible(false); // Hide second text before animation

      // Delay the visibility changes to trigger the animation
      setTimeout(() => {
        setIsFirstTextVisible(true); // Show the first text after animation duration
      }, 1000); // Delay to match animation duration

      setTimeout(() => {
        setIsSecondTextVisible(true); // Show the second text after first text animation
      }, 2000); // Delay for the second animation
    }, 5000); // Change text every 4 seconds

    return () => clearInterval(textChangeInterval); // Cleanup on component unmount
  }, []);

  const getText = (index) => {
    switch (index) {
      case 0:
        return (
          <>
            <h1
              className={`text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mt-[5px] opacity-0 ${
                isFirstTextVisible ? "animate-slideDown" : ""
              }`}
            >
              {/* Personal Loans To */}
              Best Loans
            </h1>
            <h1
              className={`text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mt-[5px] opacity-0 ${
                isSecondTextVisible ? "animate-slideUp" : ""
              }`}
            >
              Affordable Home Loans in India
            </h1>
          </>
        );
      case 1:
        return (
          <>
            <h1
              className={`text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mt-[5px] opacity-0 ${
                isFirstTextVisible ? "animate-slideDown" : ""
              }`}
            >
              Digital, Quick & Easy
            </h1>
            <h1
              className={`text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mt-[5px] opacity-0 ${
                isSecondTextVisible ? "animate-slideUp" : ""
              }`}
            >
              At 8.15% Interest
            </h1>
          </>
        );
      // case 2:
      //   return (
      //     <>
      //       <h1
      //         className={`text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mt-[5px] opacity-0 ${
      //           isFirstTextVisible ? "animate-slideDown" : ""
      //         }`}
      //       >
      //         Transform Your Future Now
      //       </h1>
      //       <h1
      //         className={`text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mt-[5px] opacity-0 ${
      //           isSecondTextVisible ? "animate-slideUp" : ""
      //         }`}
      //       >
      //         Begin Your Success Story
      //       </h1>
      //     </>
      //   );
      default:
        return null;
    }
  };

  return (
    <div className="font-helvetica text-[18px]">
      {/* ✅ Add SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />
      <Header />
      <div className="relative h-[110vh] mt-[80px] sm:mt-[120px] md:mt-[175px]">
        <video
          autoPlay
          loop
          muted
          className="absolute top-0 left-0 w-full h-full object-cover z-[-1]"
          src="/assets/HomePage/BLLoanVideo.mp4"
        ></video>

        <div className="absolute top-0 left-0 w-full h-full bg-black opacity-50 z-[-1]" />

        <div className="relative z-10 mt-[-50px] text-white flex flex-col justify-center items-center h-full">
          <div className="text-center">
            <p className=" text-sm sm:text-base md:text-lg">
              Best Loans For{" "}
              <span className="text-blue-400">Bright Futures</span>
            </p>

            {/* Animated Title */}
            {getText(currentText)}
          </div>

          <div className="mt-6 flex flex-col sm:flex-row sm:gap-6 gap-4 items-center justify-center">
            <button
              onClick={() => {
                // ✅ Send Meta CAPI event when the user clicks the button
                sendMetaEvent("Apply Loan Clicked", localStorage.getItem("applicant_email"), localStorage.getItem("applicant_mobile"));
                
                navigate("/apply-loan");
              }}
              className="bg-white gap-[4px] text-[#33315B] px-4 sm:px-6 py-2 font-semibold hover:bg-[#33315B] hover:text-white h-[45px] sm:h-[55px] w-[180px] sm:w-[225px] flex items-center justify-center space-x-2"
            >
              <span className="text-[12px] sm:text-[14px]">APPLY FOR LOAN</span>
              <span className="font-extralight opacity-50">|</span>
              <ChevronsRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* <button className="flex text-[#00CDE5] items-center gap-2 border-2 border-[#00CDE5] rounded-full w-[55px] h-[55px] p-0 justify-center hover:bg-[#00CDE5] hover:text-white transition">
              ▶
            </button>

            <span className="ml-[-12px] text-sm sm:text-base md:text-lg uppercase tracking-wider font-semibold">
              Award Winning
            </span> */}
          </div>
        </div>
      </div>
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
      <BanksSlider />
      <Footer />
    </div>
  );
};

export default HomePage;
