// import { CheckCheck, ChevronsRight } from "lucide-react";
// import React from "react";
// import { motion } from "framer-motion";
// import { useNavigate } from "react-router-dom";
// import SEO from "../../Components/SEO";

// const CreditReport = () => {
//   const navigate = useNavigate();

//   return (
//     <div className="bg-blue-50 py-10 px-4">
//       {/* ✅ Add SEO Component */}
//       <SEO
//         title="Best Home Loans in India - Compare & Apply Online | BestLoans"
//         description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
//         keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
//         canonical="https://bestloans.co.in/"
//       />
//       <div className="container mx-auto flex flex-col md:flex-row items-center">
//         {/* Left Section: Image */}
//         <div className="md:w-1/2 flex justify-center">
//           <img
//             src="/assets/HOME PAGE/441X344-01.png"
//             alt="Credit Report App Screenshot"
//             className="w-3/4 md:w-1/2 lg:w-[500px] mb-[-20px] md:mb-[-40px]"
//           />
//         </div>

//         {/* Right Section: Content */}
//         <motion.div
//           className="md:w-1/2 mt-6 md:mt-0 md:pl-10 text-center md:text-left"
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.2 }}
//           transition={{ duration: 0.8, ease: "easeOut" }}
//         >
//           <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
//             Get your latest FREE Credit Report
//           </h2>

//           <ul className="text-gray-700 space-y-3 mb-6">
//             <li className="flex items-start space-x-3">
//               <CheckCheck className="text-blue-500 min-w-[20px] sm:min-w-[24px]" />
//               <span className="text-sm sm:text-base">
//                 <span className="font-bold text-yellow-500">2 CRORE+</span>{" "}
//                 people have got their Credit Scores for FREE!
//               </span>
//             </li>
//             <li className="flex items-start space-x-3">
//               <CheckCheck className="text-blue-500 min-w-[20px] sm:min-w-[24px]" />
//               <span className="text-sm sm:text-base">
//                 Improve chances of bank approval
//               </span>
//             </li>
//           </ul>

//           <motion.button
//             onClick={() => navigate("/know-your-cibil")}
//             className="bg-white gap-[4px] text-[#33315B] px-4 sm:px-6 py-2 font-semibold hover:bg-[#33315B] hover:text-white h-[45px] sm:h-[55px] w-full sm:w-[300px] flex items-center justify-center space-x-2 mx-auto md:mx-0"
//             initial={{ opacity: 0, scale: 0.9 }}
//             whileInView={{ opacity: 1, scale: 1 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
//           >
//             <span className="text-[12px] sm:text-[14px]">
//               Check your FREE Credit Score
//             </span>
//             <ChevronsRight className="w-4 h-4 sm:w-5 sm:h-5" />
//           </motion.button>
//         </motion.div>
//       </div>
//     </div>
//   );
// };

// export default CreditReport;

import { CheckCheck, ChevronsRight } from "lucide-react";
import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import SEO from "../../Components/SEO";

const CreditReport = () => {
  const navigate = useNavigate();

  const seoProps = useMemo(() => ({
    title: "Best Home Loans in India - Compare & Apply Online | BestLoans",
    description:
      "Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans.",
    keywords:
      "home loans, mortgage, finance, low interest home loans, best loans, apply loan online",
    canonical: "https://bestloans.co.in/",
  }), []);

  const listItems = [
    {
      text: (
        <>
          <span className="font-bold text-yellow-500">2 CRORE+</span> people
          have got their Credit Scores for FREE!
        </>
      ),
    },
    { text: "Improve chances of bank approval" },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <div className="bg-blue-50 py-10 px-4">
      <SEO {...seoProps} />
      <div className="container mx-auto flex flex-col md:flex-row items-center">
        {/* Left Section: Image */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src="/assets/HOME PAGE/441X344-01.png"
            alt="Credit Report App Screenshot"
            className="w-3/4 md:w-1/2 lg:w-[500px] mb-[-20px] md:mb-[-40px]"
            loading="lazy"
          />
        </div>

        {/* Right Section: Content */}
        <motion.div
          className="md:w-1/2 mt-6 md:mt-0 md:pl-10 text-center md:text-left"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
            Get your latest FREE Credit Report
          </h2>

          <ul className="text-gray-700 space-y-3 mb-6">
            {listItems.map((item, index) => (
              <li key={index} className="flex items-start space-x-3">
                <CheckCheck className="text-blue-500 min-w-[20px] sm:min-w-[24px]" />
                <span className="text-sm sm:text-base">{item.text}</span>
              </li>
            ))}
          </ul>

          <motion.button
            onClick={() => navigate("/know-your-cibil")}
            className="bg-white gap-2 text-[#33315B] px-6 py-2 font-semibold hover:bg-[#33315B] hover:text-white h-[45px] sm:h-[55px] w-full sm:w-[300px] flex items-center justify-center transition-transform duration-300 ease-in-out shadow-md hover:scale-105"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-[12px] sm:text-[14px]">
              Check your FREE Credit Score
            </span>
            <ChevronsRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default CreditReport;
