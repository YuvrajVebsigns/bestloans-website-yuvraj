// import { ChevronsRight } from "lucide-react";
// import React from "react";
// import { useNavigate } from "react-router-dom"; // Import the hook

// const ApplyLoanBanner = () => {
//   const navigate = useNavigate(); // Get the navigate function

//   return (
//     <div className="bg-[#F9F9F9] p-4 sm:p-8">
//       <div className="relative text-white bg-white h-auto sm:h-40 flex flex-col sm:flex-row items-center justify-center sm:mx-28 font-helvetica z-10">
//         {/* Left Section (Mobile Adjustments) */}
//         <div className="w-full sm:w-1/2 p-4 sm:p-10 bg-white z-10 text-center sm:text-left">
//           <p className="text-cyan-300 font-semibold text-xs sm:text-sm tracking-wide">
//             GET A QUICK LOAN
//           </p>
//           <h1 className="text-xl sm:text-3xl font-bold text-[#2E2C54] sm:text-left">
//             Get A Home Loan Quickly
//           </h1>
//         </div>

//         {/* Diagonal Divider (Only for Desktop) */}
//         <div
//           className="hidden sm:block absolute inset-0 z-20"
//           style={{
//             clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 100%, 0 50%)",
//           }}
//         ></div>

//         {/* Right Section */}
//         <div className="w-full sm:w-1/2 h-full relative flex flex-col items-center sm:items-start">
//           {/* Background Image Layer */}
//           <div
//             className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
//             style={{
//               backgroundImage: 'url("/assets/HomePage/LoanBanner.jpg")',
//             }}
//           >
//             {/* Overlay Color Layer */}
//             <div className="absolute inset-0 bg-[#00CDE5] opacity-60"></div>
//           </div>

//           {/* Apply Button on Top (Mobile Adjustments) */}
//           <div className="absolute top-1/2 right-4 sm:right-8 transform -translate-y-1/2 z-30 flex sm:block">
//             <button
//               onClick={() => navigate("/apply-loan")}
//               className="bg-white gap-[4px] text-[#00c3e3] px-4 sm:px-6 py-2 font-semibold hover:bg-[#00c3e3] hover:text-white h-[45px] sm:h-[55px] w-[180px] sm:w-[225px] flex items-center justify-center space-x-2"
//             >
//               <span className="text-[12px] sm:text-[14px]">APPLY FOR LOAN</span>
//               <span className="font-extralight opacity-50">|</span>
//               <ChevronsRight className="w-4 h-4 sm:w-5 sm:h-5" />
//             </button>
//           </div>
//         </div>

//         {/* Centered Image (Hide on Mobile) */}
//         <div className="absolute inset-0 justify-center items-center z-10 hidden sm:flex">
//           <img
//             src="/assets/HomePage/cash.png"
//             alt="Loan Banner"
//             className="object-contain h-32 mt-[33px] ml-28"
//             style={{
//               animation: "left-right 2s ease-in-out infinite",
//             }}
//           />
//         </div>

//         {/* Add this in the <style> tag in your JSX or in a global CSS file */}
//         <style>
//           {`
//     @keyframes left-right {
//       0% {
//         transform: translateX(0);
//       }
//       50% {
//         transform: translateX(20px);
//       }
//       100% {
//         transform: translateX(0);
//       }
//     }
//   `}
//         </style>
//       </div>
//     </div>
//   );
// };

// export default ApplyLoanBanner;

import { ChevronsRight } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom"; // Import the hook
import { motion } from "framer-motion"; // Import motion
import SEO from "./SEO";
import { toast } from "react-toastify";


const ApplyLoanBanner = () => {
  const navigate = useNavigate(); // Get the navigate function

  // Animation Variants for the left section
  const leftSectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20, delay: 0.3 },
    },
  };

  const handleApplyLoan = () => {
    const email = localStorage.getItem("applicant_email");
    const jwtToken = localStorage.getItem("jwt_token");
    const publicId = localStorage.getItem("public_id");

    if (email && jwtToken && publicId) {
      navigate("/apply-loan");
    } else {
      toast.warn("Please login first before applying for a loan.");
    }
  };

  return (
    <div className="bg-[#F9F9F9] p-4 sm:p-8">
      {/* ✅ Add SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />
      <div className="relative text-white bg-white h-auto sm:h-40 flex flex-col sm:flex-row items-center justify-center sm:mx-28 font-helvetica z-10 overflow-hidden">
        {/* Left Section (Responsive Adjustments) */}
        <motion.div
          className="w-full sm:w-1/2 p-4 sm:p-10 bg-white z-10 text-center sm:text-left"
          variants={leftSectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.8 }}
        >
          <p className="text-cyan-300 font-semibold text-xs sm:text-sm tracking-wide">
            GET A QUICK LOAN
          </p>
          <h1 className="text-lg sm:text-3xl font-bold text-[#2E2C54]">
            Get A Home Loan Quickly
          </h1>
        </motion.div>

        {/* Diagonal Divider (Only for Large Screens) */}
        <div
          className="hidden sm:block absolute inset-0 z-20"
          style={{
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 100%, 0 50%)",
          }}
        ></div>

        {/* Right Section */}
        <div className="w-full sm:w-1/2 h-full relative flex flex-col items-center sm:items-start">
          {/* Background Image Layer */}
          <div
            className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: 'url("/assets/HomePage/LoanBanner.jpg")',
            }}
          >
            {/* Overlay Color Layer */}
            <div className="absolute inset-0 bg-[#33315B] opacity-60"></div>
          </div>

          {/* Apply Button (Positioning Adjustments) */}
          {/* <div className="relative sm:absolute top-auto sm:top-1/2 sm:right-8 transform sm:-translate-y-1/2 z-30 flex sm:block mt-6 mb-6 sm:mt-0">
            <button
              onClick={() => navigate("/apply-loan")}
              className="bg-white text-[#33315B] px-4 sm:px-6 py-2 font-semibold hover:bg-[#33315B] hover:text-white h-[45px] sm:h-[55px] w-[180px] sm:w-[225px] flex items-center justify-center space-x-2 rounded-md shadow-md"
            >
              <span className="text-[12px] sm:text-[14px]">APPLY FOR LOAN</span>
              <span className="font-extralight opacity-50">|</span>
              <ChevronsRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div> */}
          <div className="relative sm:absolute top-auto sm:top-1/2 sm:right-8 transform sm:-translate-y-1/2 z-30 flex sm:block mt-6 mb-6 sm:mt-0">
      <button
        onClick={handleApplyLoan}
        className="bg-white text-[#33315B] px-4 sm:px-6 py-2 font-semibold hover:bg-[#33315B] hover:text-white h-[45px] sm:h-[55px] w-[180px] sm:w-[225px] flex items-center justify-center space-x-2 rounded-md shadow-md"
      >
        <span className="text-[12px] sm:text-[14px]">APPLY FOR LOAN</span>
        <span className="font-extralight opacity-50">|</span>
        <ChevronsRight className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>
    </div>
        </div>
      </div>
    </div>
  );
};

export default ApplyLoanBanner;
