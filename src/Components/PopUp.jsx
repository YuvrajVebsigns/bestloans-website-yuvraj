// import { useState, useEffect } from "react";
// import SEO from "./SEO";

// const LoanPopup = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   useEffect(() => {
//     // Show popup every 1 minute
//     const interval = setInterval(() => {
//       setIsOpen(true);
//     }, 600000); // 60000 ms = 1 minute

//     return () => clearInterval(interval); // Cleanup interval on unmount
//   }, []);

//   return (
//     <>
//       {/* ✅ Add SEO Component */}
//       <SEO
//         title="Best Home Loans in India - Compare & Apply Online | BestLoans"
//         description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
//         keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
//         canonical="https://bestloans.co.in/"
//       />
//       {/* Popup */}
//       {isOpen && (
//         <div className="font-helvetica fixed  inset-0  bg-black bg-opacity-50 flex items-center justify-center z-[9999]">
//           <div className="bg-white p-6 rounded-[20px] shadow-lg w-96 relative z-[10000]">
//             {/* Close Button */}
//             <button
//               onClick={() => setIsOpen(false)}
//               className="absolute top-3 right-3 text-gray-600 text-xl font-bold"
//             >
//               ×
//             </button>

//             {/* Image */}
//             <img
//               src="/assets/HomePage/PopupImage.png"
//               alt="Loan Offer"
//               className="w-full h-auto  mb-4"
//             />

//             {/* Apply Loan Button */}
//             <button className="w-full bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-white py-3 transition-all duration-300 hover:opacity-90">
//               <a
//                 href="/apply-loan"
//                 className="w-full h-full block text-[#33315B] text-center font-semibold"
//               >
//                 Apply Home Loan
//               </a>
//             </button>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default LoanPopup;

import { useState, useEffect } from "react";
import SEO from "./SEO";

const LoanPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Show popup every 1 minute
    const interval = setInterval(() => {
      setIsOpen(true);
    }, 600000); // 600000 ms = 10 minutes

    return () => clearInterval(interval); // Cleanup interval on unmount
  }, []);

  return (
    <>
      {/* ✅ SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />

      {/* ✅ Popup */}
      {isOpen && (
        <div className="font-helvetica fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999] p-4">
          <div className="bg-white p-4 sm:p-6 rounded-[20px] shadow-lg w-full max-w-xs sm:max-w-sm md:max-w-md relative z-[10000]">
            
            {/* ✅ Close Button (Improved for Small Screens) */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-2 right-2 sm:top-3 sm:right-3 text-gray-600 text-lg sm:text-xl font-bold"
            >
              ×
            </button>

            {/* ✅ Image (Mobile & Tablet Optimized) */}
            <img
              src="/assets/HomePage/PopupImage.png"
              alt="Loan Offer"
              className="w-full h-auto mb-4 rounded-lg"
            />

            {/* ✅ Apply Loan Button (Fully Responsive) */}
            <button className="w-full bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-white py-3 transition-all duration-300 hover:opacity-90">
              <a
                href="/apply-loan"
                className="w-full h-full block text-[#33315B] text-center font-semibold"
              >
                Apply Home Loan
              </a>
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default LoanPopup;
