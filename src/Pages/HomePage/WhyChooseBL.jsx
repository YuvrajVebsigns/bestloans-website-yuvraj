// import { ChevronsRight, CircleDollarSign, HandCoins } from "lucide-react";
// import React from "react";

// const WhyChooseBL = () => {
//   return (
//     <div
//       className="bg-[#1B1B3A] text-white py-16 md:py-28 px-6 md:pl-16 relative h-auto md:h-[100vh] font-helvetica"
//       style={{
//         backgroundImage: 'url("/assets/HomePage/WhyChooseBG.png")',
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//         backgroundBlendMode: "overlay",
//         backgroundColor: "#1B1B3A", // Ensures the background color stays
//       }}
//     >
//       <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center">
//         {/* Text Content */}
//         <div className="md:w-1/2 mb-10 md:mb-0">
//           {/* Heading */}
//           <p className="text-[#00CDE5] font-semibold tracking-wide uppercase">
//             What We're Doing
//           </p>
//           <h2 className="text-2xl md:text-3xl font-bold text-white mt-2 mb-4">
//             Why You Should Choose <br />
//             BestLoans?
//           </h2>
//           <p className="text-gray-400 mb-6">
//             BestLoans is an unique platform where you can apply & get home
//             loans with best offers comfortably from your home without having to
//             go through the hassle of manually processing with multiple banks
//             separately.
//           </p>

//           {/* Features */}
//           <div className="border-[#9696B7] border-[0.5px] mb-8"></div>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
//             {/* Feature 1 */}
//             <div className="flex items-start">
//               <div className="bg-[#00CDE5] p-4 rounded-full mr-4 text-white">
//                 <HandCoins />
//               </div>
//               <div>
//                 <h3 className="font-semibold text-lg md:text-xl mb-2">
//                   Lower Rates
//                 </h3>
//                 <p className="text-gray-400 text-sm md:text-base">
//                   Radical Candor Upsell
//                   <br />
//                   This Is A No-Brainer
//                 </p>
//               </div>
//             </div>
//             {/* Feature 2 */}
//             <div className="flex items-start">
//               <div className="bg-[#00CDE5] p-4 rounded-full mr-4 text-white">
//                 <CircleDollarSign />
//               </div>
//               <div>
//                 <h3 className="font-semibold text-lg md:text-xl mb-2">
//                   Quick And Easy
//                 </h3>
//                 <p className="text-gray-400 text-sm md:text-base">
//                   Back To The Drawing-Board Show Grit
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Button */}
//           <button className="bg-transparent mt-8 md:mt-16 border gap-[4px] text-white px-4 md:px-6 py-2 md:py-4 font-semibold hover:bg-[#00c3e3] flex items-center justify-center space-x-2">
//             <span className="text-xs md:text-[14px] uppercase">
//               Request For Loan
//             </span>
//             <span className="font-extralight opacity-50">|</span>
//             <ChevronsRight className="w-4 h-4 md:w-5 md:h-5 text-white" />
//           </button>
//         </div>

//         {/* Image Section */}
//         <div className="relative flex justify-center items-center md:w-1/2">
//           {/* Rotating Image */}
//           <img
//             src="/assets/HomePage/RotatingImg.png"
//             alt="Round Image"
//             className="absolute md:right-[100px] md:top-[50px] w-[70px] h-[70px] md:w-[90px] md:h-[90px] object-cover rounded-full animate-rotate"
//           />

//           {/* Meeting Image */}
//           <div className="relative ml-10 mt-10 md:mt-0 z-10">
//             <div className="rounded-l-full border-4 border-[#00CDE5] overflow-hidden">
//               <img
//                 src="/assets/HomePage/WhyChooseCurveImg.jpg"
//                 alt="Team Meeting"
//                 className="w-[300px] h-[200px] md:w-[600px] md:h-[350px] object-cover"
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default WhyChooseBL;

import { ChevronsRight, BadgeIndianRupee, HandCoins } from "lucide-react";
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SEO from "../../Components/SEO";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const WhyChooseBL = () => {
  const navigate = useNavigate();

  const Wrapper = window.innerWidth >= 768 ? motion.div : "div"; // Use motion.div for desktop, div for mobile

  // Animation variants
  const textVariants = {
    hidden: { opacity: 0, y: 100 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20, delay: 0.3 },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, x: 100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", stiffness: 100, damping: 20, delay: 0.3 },
    },
  };

  const handleRequestLoan = () => {
    const email = localStorage.getItem("applicant_email");
    const jwtToken = localStorage.getItem("jwt_token");
    const publicId = localStorage.getItem("public_id");

    if (email && jwtToken && publicId) {
      navigate("/apply-loan");
    } else {
      toast.warn("Please login or register first before requesting a loan.");
    }
  };

  // return (
  //   <div
  //     className="bg-[#1B1B3A] text-white py-16 md:py-28 px-6 md:pl-16 relative font-helvetica overflow-hidden"
  //     // className="bg-[#1B1B3A] text-white py-16 md:py-28 px-6 md:pl-16 relative h-auto md:h-[140vh] font-helvetica"
  //     style={{
  //       backgroundImage: 'url("/assets/HomePage/WhyChooseBG.png")',
  //       backgroundSize: "cover",
  //       backgroundPosition: "center",
  //       backgroundBlendMode: "overlay",
  //       backgroundColor: "#1B1B3A", // Ensures the background color stays
  //     }}
  //   >
  //     {/* ✅ Add SEO Component */}
  //     <SEO
  //       title="Best Home Loans in India - Compare & Apply Online | BestLoans"
  //       description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
  //       keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
  //       canonical="https://bestloans.co.in/"
  //     />
  //     <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center">
  //       {/* Text Content */}
  //       <div className="md:w-1/2 mb-10 md:mb-0">
  //         {/* Heading */}
  //         <p className="text-[#00CDE5] font-semibold tracking-wide uppercase">
  //           What We're Doing
  //         </p>
  //         <h2 className="text-2xl md:text-3xl font-bold text-white mt-2 mb-4">
  //           Why You Should Choose <br />
  //           Best Loans?
  //         </h2>
  //         <ul className="list-disc pl-7 text-white mb-6">
  //           <li>
  //             <b>Unmatched Interest Rates:</b> <br /> Starting at 7.85%, we
  //             offer one of the lowest rates in the market.
  //           </li>
  //           <li className="mt-2">
  //             <b>Quick & Hassle-Free:</b> <br /> Say goodbye to lengthy
  //             paperwork with our fully digital process.
  //           </li>
  //           <li className="mt-2">
  //             <b>Expert Support:</b> <br /> Our experienced advisors guide you
  //             every step of the way.
  //           </li>
  //           <li className="mt-2">
  //             <b>Tailored Solutions:</b> <br /> Loans designed to fit your
  //             unique needs and goals.
  //           </li>
  //           <li className="mt-2">
  //             <b>Trust & Transparency:</b> <br /> No hidden fees, no
  //             surprises—just honest, reliable service.
  //           </li>
  //         </ul>
  //         <h1 className="mb-3 font-bold text-2xl">
  //           Let us be your partner in turning your dream of homeownership into
  //           reality.
  //         </h1>

  //         {/* Features */}
  //         <div className="border-[#9696B7] border-[0.5px] mb-8"></div>
  //         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
  //           {/* Feature 1 */}
  //           <div className="flex items-start">
  //             <div className="bg-[#00CDE5] p-4 rounded-full mr-4 text-white hover:bg-gradient-to-r hover:from-gray-400 hover:to-yellow-500 transition-all duration-500 ease-in-out transform hover:scale-105">
  //               <HandCoins />
  //             </div>
  //             <div>
  //               <h3 className="font-semibold text-lg md:text-xl mb-2">
  //                 Lower Interest Rates
  //               </h3>
  //               <p className="text-gray-400 text-sm md:text-base">
  //                 Get affordable home loans with competitive interest rates and
  //                 flexible repayment options.
  //               </p>
  //             </div>
  //           </div>
  //           {/* Feature 2 */}
  //           <div className="flex items-start">
  //             <div className="bg-[#00CDE5] p-4 rounded-full mr-4 text-white hover:bg-gradient-to-r hover:from-gray-400 hover:to-yellow-500 transition-all duration-500 ease-in-out transform hover:scale-105">
  //               <BadgeIndianRupee />
  //             </div>
  //             <div>
  //               <h3 className="font-semibold text-lg md:text-xl mb-2">
  //                 Quick and Easy Process
  //               </h3>
  //               <p className="text-gray-400 text-sm md:text-base">
  //                 Hassle-free home loan application with minimal paperwork and
  //                 fast approvals.
  //               </p>
  //             </div>
  //           </div>
  //         </div>

  //         {/* Button */}
  //         <button
  //           onClick={handleRequestLoan}
  //           className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-white mt-8 md:mt-16 gap-[4px] px-4 md:px-6 py-2 md:py-4 font-semibold hover:from-[#C69347] hover:via-[#F4DA99] hover:to-[#BA8F40] flex items-center justify-center space-x-2 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
  //         >
  //           <span className="text-xs md:text-[14px] uppercase">
  //             Request For Loan
  //           </span>
  //           <span className="font-extralight opacity-50">|</span>
  //           <ChevronsRight className="w-4 h-4 md:w-5 md:h-5 text-white" />
  //         </button>
  //       </div>

  //       {/* Image Section */}
  //       <Wrapper
  //         className="relative flex justify-center items-center md:w-1/2"
  //         {...(window.innerWidth >= 768 && {
  //           variants: imageVariants,
  //           initial: "hidden",
  //           whileInView: "visible",
  //           viewport: { once: true, amount: 0.8 },
  //         })}
  //       >
  //         {/* Rotating Image */}
  //         {/* <img
  //           src="/assets/HomePage/RotatingImg.png"
  //           alt="Round Image"
  //           className="absolute md:right-[100px] md:top-[50px] w-[70px] h-[70px] md:w-[90px] md:h-[90px] object-cover rounded-full animate-rotate"
  //         /> */}

  //         {/* Meeting Image */}
  //         <div className="relative ml-10 mt-10 md:mt-0 z-10">
  //           <div className="  overflow-hidden">
  //             <img
  //               src="/assets/HOME PAGE/1200X800 NEW-01.png"
  //               alt="Team Meeting"
  //               className="w-[300px] h-[200px] md:w-[600px] md:h-[350px] object-contain"
  //             />
  //           </div>
  //         </div>
  //       </Wrapper>
  //     </div>
  //   </div>
  // );

  return (
    <div
      className="bg-[#1B1B3A] text-white py-16 md:py-28 px-6 md:px-16 font-helvetica"
      style={{
        backgroundImage: 'url("/assets/HomePage/WhyChooseBG.png")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundBlendMode: "overlay",
        backgroundColor: "#1B1B3A",
      }}
    >
      {/* ✅ SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start gap-10">
        {/* Text Content */}
        <div className="md:w-1/2">
          <p className="text-[#00CDE5] font-semibold tracking-wide uppercase">
            What We're Doing
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-white mt-2 mb-4">
            Why You Should Choose <br /> Best Loans?
          </h2>
          <ul className="list-disc pl-7 text-white mb-6 space-y-2">
            <li>
              <b>Unmatched Interest Rates:</b> <br /> Starting at 7.85%, we offer
              one of the lowest rates in the market.
            </li>
            <li>
              <b>Quick & Hassle-Free:</b> <br /> Say goodbye to lengthy paperwork
              with our fully digital process.
            </li>
            <li>
              <b>Expert Support:</b> <br /> Our experienced advisors guide you
              every step of the way.
            </li>
            <li>
              <b>Tailored Solutions:</b> <br /> Loans designed to fit your unique
              needs and goals.
            </li>
            <li>
              <b>Trust & Transparency:</b> <br /> No hidden fees, no
              surprises—just honest, reliable service.
            </li>
          </ul>

          <h1 className="mb-3 font-bold text-2xl">
            Let us be your partner in turning your dream of homeownership into
            reality.
          </h1>

          {/* Divider */}
          <div className="border-[#9696B7] border-[0.5px] my-8"></div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="flex items-start">
              <div className="bg-[#00CDE5] p-4 rounded-full mr-4 text-white hover:bg-gradient-to-r hover:from-gray-400 hover:to-yellow-500 transition-all transform hover:scale-105">
                <HandCoins />
              </div>
              <div>
                <h3 className="font-semibold text-lg md:text-xl mb-2">
                  Lower Interest Rates
                </h3>
                <p className="text-gray-400 text-sm md:text-base">
                  Get affordable home loans with competitive interest rates and
                  flexible repayment options.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-[#00CDE5] p-4 rounded-full mr-4 text-white hover:bg-gradient-to-r hover:from-gray-400 hover:to-yellow-500 transition-all transform hover:scale-105">
                <BadgeIndianRupee />
              </div>
              <div>
                <h3 className="font-semibold text-lg md:text-xl mb-2">
                  Quick and Easy Process
                </h3>
                <p className="text-gray-400 text-sm md:text-base">
                  Hassle-free home loan application with minimal paperwork and
                  fast approvals.
                </p>
              </div>
            </div>
          </div>

          {/* Button */}
          <button
            onClick={handleRequestLoan}
            className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-white mt-10 px-6 py-4 font-semibold hover:from-[#C69347] hover:via-[#F4DA99] hover:to-[#BA8F40] flex items-center justify-center space-x-2 transition transform hover:scale-105 shadow-lg"
          >
            <span className="text-xs md:text-sm uppercase">
              Request For Loan
            </span>
            <span className="font-extralight opacity-50">|</span>
            <ChevronsRight className="w-4 h-4 md:w-5 md:h-5 text-white" />
          </button>
        </div>

        {/* Image Section */}
        <div className="md:w-1/2 flex justify-center items-center">
          <img
            src="/assets/HOME PAGE/1200X800 NEW-01.png"
            alt="Team Meeting"
            className="w-[300px] h-[200px] md:w-[600px] md:h-[350px] object-contain"
          />
        </div>
      </div>
    </div>
  );

};

export default WhyChooseBL;
