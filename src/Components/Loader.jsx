// import React from "react";

// const Loader = () => {
//   return (
//     <div className="fixed inset-0 bg-[#2E2C54] font-helvetica flex flex-col items-center justify-center z-[1000]">
//       {/* Book Page-Turning Effect */}
//       <div className="relative w-60 h-60">
//         <img
//           src="/assets/Loader/Loader.png" // Replace with the actual image path
//           alt="Loading"
//           className="w-60 h-60 animate-pageTurn"
//         />
//       </div>
//       <p className="mt-4 text-3xl font-semibold text-white animate-pulse">
//         Loading
//       </p>
//     </div>
//   );
// };

// export default Loader;

import React, { useState, useEffect } from "react";
import SEO from "./SEO";

const loaderTexts = ["Ab Loan Lena Ho Asaan!"];

const getRandomIndex = () => Math.floor(Math.random() * loaderTexts.length);

const Loader = () => {
  const [textIndex, setTextIndex] = useState(getRandomIndex());

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex(getRandomIndex());
    }, 2000); // Change text every 2 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-[#2E2C54] font-helvetica flex flex-col items-center justify-center z-[1000]">
      {/* ✅ Add SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />
      {/* Book Page-Turning Effect */}
      <div className="relative w-60 h-60">
        <img
          src="/assets/Loader/Loader.png" // Replace with the actual image path
          alt="Loading"
          className="w-64 h-60 animate-pageTurn"
        />
      </div>
      <p className="mt-4 text-3xl font-semibold text-white animate-pulse">
        {loaderTexts[textIndex]}
      </p>
    </div>
  );
};

export default Loader;
