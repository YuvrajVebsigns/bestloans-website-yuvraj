// import React from "react";
// import { Link } from "react-router-dom";

// const ComparisonCharts = () => {
//   return (
//     <div className="overflow-x-auto p-16 font-helvetica">
//       <div className="flex justify-center items-center">
//         <Link to="/know-your-cibil">
//           <img
//             src="/assets/HomePage/CreditScore.svg"
//             alt="Credit Score"
//             className="mb-10 cursor-pointer"
//           />
//         </Link>
//       </div>

//       <h2 className="text-2xl font-bold mb-3 text-[#1B1B3A]">
//         Competitor Banks Chart for Home Loan Interest Rates in 2025
//       </h2>
//       <h2 className="text-base font-bold mb-3 text-[#00CDE5]">
//         How Best Loans Stands Out
//       </h2>
//       <ul className="list-disc list-inside mb-5 text-gray-700">
//         <li>Lowest interest rate at 8.35%.</li>
//         <li>Fully digital and paperless process.</li>
//         <li>Personalized support from experienced advisors.</li>
//       </ul>
//       <table className="min-w-full bg-white border border-gray-300">
//         <thead>
//           <tr className="bg-gray-200">
//             <th className="border px-4 py-2 text-left">Bank</th>
//             <th className="border px-4 py-2 text-left">Interest Rate (2025)</th>
//             <th className="border px-4 py-2 text-left">Features</th>
//             <th className="border px-4 py-2 text-left">Apply Now</th>
//           </tr>
//         </thead>
//         <tbody>
//           <tr>
//             <td className="border px-4 py-2">
//               <img src="/assets/HomePage/SBISmall.png" alt="" />
//               SBI Home Loans{" "}
//             </td>
//             <td className="border px-4 py-2">8.45%</td>
//             <td className="border px-4 py-2">
//               Large network, reliable services
//             </td>
//             <td className="border px-4 py-2 text-center">
//               <button className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-white px-3 py-1 rounded hover:from-[#C69347] hover:via-[#F4DA99] hover:to-[#BA8F40] transition">
//                 Apply Now
//               </button>
//             </td>
//           </tr>
//           <tr>
//             <td className="border px-4 py-2">
//               <img src="/assets/HomePage/HDFCSmall.png" alt="" />
//               HDFC Home Loans
//             </td>
//             <td className="border px-4 py-2">8.50%</td>
//             <td className="border px-4 py-2">Flexible repayment plans</td>
//             <td className="border px-4 py-2 text-center">
//               <button className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-white px-3 py-1 rounded hover:from-[#C69347] hover:via-[#F4DA99] hover:to-[#BA8F40] transition">
//                 Apply Now
//               </button>
//             </td>{" "}
//           </tr>
//           <tr>
//             <td className="border px-4 py-2">
//               <img
//                 src="/assets/HomePage/ICICISmall.png"
//                 alt=""
//                 className="h-[44px] w-[44px]"
//               />
//               ICICI Bank
//             </td>
//             <td className="border px-4 py-2">8.60%</td>
//             <td className="border px-4 py-2">
//               Quick approvals, online application
//             </td>
//             <td className="border px-4 py-2 text-center">
//               <button className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-white px-3 py-1 rounded hover:from-[#C69347] hover:via-[#F4DA99] hover:to-[#BA8F40] transition">
//                 Apply Now
//               </button>
//             </td>{" "}
//           </tr>
//           <tr>
//             <td className="border px-4 py-2">
//               <img
//                 src="/assets/HomePage/AXISSmall.png"
//                 alt=""
//                 className="h-[44px] w-[44px]"
//               />
//               Axis Bank
//             </td>
//             <td className="border px-4 py-2">8.55%</td>
//             <td className="border px-4 py-2">
//               Attractive balance transfer options
//             </td>
//             <td className="border px-4 py-2 text-center">
//               <button className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-white px-3 py-1 rounded hover:from-[#C69347] hover:via-[#F4DA99] hover:to-[#BA8F40] transition">
//                 Apply Now
//               </button>
//             </td>{" "}
//           </tr>
//           <tr>
//             <td className="border px-4 py-2">
//               <img
//                 src="/assets/HomePage/CANARASmall.png"
//                 alt=""
//                 className="h-[44px] w-[44px]"
//               />
//               Canara Bank
//             </td>
//             <td className="border px-4 py-2">8.40% p.a. to 11.75% p.a. </td>
//             <td className="border px-4 py-2">
//               Attractive balance transfer options
//             </td>
//             <td className="border px-4 py-2 text-center">
//               <button className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-white px-3 py-1 rounded hover:from-[#C69347] hover:via-[#F4DA99] hover:to-[#BA8F40] transition">
//                 Apply Now
//               </button>
//             </td>{" "}
//           </tr>
//           <tr className="bg-green-100">
//             <td className="border px-4 py-2 font-semibold">
//               <img
//                 src="/assets/Loader/Loader.png"
//                 alt=""
//                 className="h-[44px] w-[44px]"
//               />
//               Best Loans
//             </td>
//             <td className="border px-4 py-2 font-semibold">8.35%</td>
//             <td className="border px-4 py-2 font-semibold">
//               Digital process, instant approvals
//             </td>
//             <td className="border px-4 py-2 text-center">
//               <button className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-white px-3 py-1 rounded hover:from-[#C69347] hover:via-[#F4DA99] hover:to-[#BA8F40] transition">
//                 Apply Now
//               </button>
//             </td>
//           </tr>
//         </tbody>
//       </table>
//       <div className="flex justify-center items-center mt-10">
//         <Link to="/know-your-cibil">
//           <img
//             src="/assets/HomePage/CreditScore.svg"
//             alt="Credit Score"
//             className="mb-10 cursor-pointer"
//           />
//         </Link>
//       </div>

//     </div>
//   );
// };

// export default ComparisonCharts;

import React from "react";
import { Link } from "react-router-dom";

const ComparisonCharts = () => {
  return (
    <div className="overflow-x-auto px-4 py-8 md:px-10 lg:p-16 font-helvetica">
      <div className="flex justify-center items-center">
        <Link to="/know-your-cibil">
          <img
            src="/assets/HomePage/CreditScore.svg"
            alt="Credit Score"
            className="mb-6 md:mb-10 cursor-pointer w-32 md:w-40 lg:w-auto"
          />
        </Link>
      </div>

      <h2 className="text-lg md:text-2xl font-bold mb-2 md:mb-3 text-[#1B1B3A] text-center md:text-left">
        Competitor Banks Chart for Home Loan Interest Rates in 2025
      </h2>
      <h2 className="text-sm md:text-base font-bold mb-3 text-[#00CDE5] text-center md:text-left">
        How Best Loans Stands Out
      </h2>
      <ul className="list-disc list-inside mb-5 text-gray-700 text-sm md:text-base">
        <li>Lowest interest rate at 8.35%.</li>
        <li>Fully digital and paperless process.</li>
        <li>Personalized support from experienced advisors.</li>
      </ul>

      {/* Table Wrapper for Scrollability on Small Screens */}
      <div className="overflow-x-auto">
        <table className="w-full bg-white border border-gray-300 text-sm md:text-base">
          <thead>
            <tr className="bg-gray-200">
              <th className="border px-2 md:px-4 py-2 text-left">Bank</th>
              <th className="border px-2 md:px-4 py-2 text-left">
                Interest Rate (2025)
              </th>
              <th className="border px-2 md:px-4 py-2 text-left">Features</th>
              <th className="border px-2 md:px-4 py-2 text-center">
                Apply Now
              </th>
            </tr>
          </thead>
          <tbody>
            {[
              {
                bank: "SBI Home Loans",
                rate: "8.45%",
                features: "Large network, reliable services",
                img: "SBISmall.png",
              },
              {
                bank: "HDFC Home Loans",
                rate: "8.50%",
                features: "Flexible repayment plans",
                img: "HDFCSmall.png",
              },
              {
                bank: "ICICI Bank",
                rate: "8.60%",
                features: "Quick approvals, online application",
                img: "ICICISmall.png",
              },
              {
                bank: "Axis Bank",
                rate: "8.55%",
                features: "Attractive balance transfer options",
                img: "AXISSmall.png",
              },
              {
                bank: "Canara Bank",
                rate: "8.40% - 11.75%",
                features: "Attractive balance transfer options",
                img: "CANARASmall.png",
              },
              {
                bank: "Best Loans",
                rate: "8.35%",
                features: "Digital process, instant approvals",
                img: "Loader/Loader.png",
                highlight: true,
              },
            ].map((item, index) => (
              <tr
                key={index}
                className={item.highlight ? "bg-green-100 font-semibold" : ""}
              >
                <td className="border px-2 md:px-4 py-2 flex items-center gap-2">
                  <img
                    src={`/assets/HomePage/${item.img}`}
                    alt={item.bank}
                    className="h-8 w-8 md:h-12 md:w-12"
                    onError={(e) =>
                      (e.target.src = `/assets/${item.img}`)
                    }
                  />{" "}
                  {item.bank}
                </td>
                <td className="border px-2 md:px-4 py-2">{item.rate}</td>
                <td className="border px-2 md:px-4 py-2">{item.features}</td>
                <td className="border px-2 md:px-4 py-2 text-center">
                  <button className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-[#33315B] px-2 md:px-3 py-1 rounded hover:from-[#C69347] hover:via-[#F4DA99] hover:to-[#BA8F40] transition text-xs md:text-sm">
                    Apply Now
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-center items-center mt-6 md:mt-10">
        <Link to="/know-your-cibil">
          <img
            src="/assets/HomePage/CreditScore.svg"
            alt="Credit Score"
            className="cursor-pointer w-32 md:w-40 lg:w-auto"
          />
        </Link>
      </div>
    </div>
  );
};

export default ComparisonCharts;
