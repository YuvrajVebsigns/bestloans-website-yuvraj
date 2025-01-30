// import React from "react";

// const ComparisonCharts = () => {
//   return (
//     <div className="overflow-x-auto p-16">
//       <table className="min-w-full bg-white border border-gray-300">
//         <thead>
//           <tr className="bg-gray-200">
//             <th className="border px-4 py-2 text-left">Bank</th>
//             <th className="border px-4 py-2 text-left">Interest Rate (2025)</th>
//             <th className="border px-4 py-2 text-left">Processing Fee</th>
//             <th className="border px-4 py-2 text-left">Features</th>
//           </tr>
//         </thead>
//         <tbody>
//           <tr>
//             <td className="border px-4 py-2">SBI Home Loans</td>
//             <td className="border px-4 py-2">8.45%</td>
//             <td className="border px-4 py-2">₹10,000</td>
//             <td className="border px-4 py-2">Large network, reliable services</td>
//           </tr>
//           <tr>
//             <td className="border px-4 py-2">HDFC Bank</td>
//             <td className="border px-4 py-2">8.50%</td>
//             <td className="border px-4 py-2">₹5,000 - ₹10,000</td>
//             <td className="border px-4 py-2">Flexible repayment plans</td>
//           </tr>
//           <tr>
//             <td className="border px-4 py-2">ICICI Bank</td>
//             <td className="border px-4 py-2">8.60%</td>
//             <td className="border px-4 py-2">₹3,000 - ₹5,000</td>
//             <td className="border px-4 py-2">Quick approvals, online application</td>
//           </tr>
//           <tr>
//             <td className="border px-4 py-2">Axis Bank</td>
//             <td className="border px-4 py-2">8.55%</td>
//             <td className="border px-4 py-2">₹10,000</td>
//             <td className="border px-4 py-2">Attractive balance transfer options</td>
//           </tr>
//           <tr className="bg-green-100">
//             <td className="border px-4 py-2 font-semibold">Best Loans</td>
//             <td className="border px-4 py-2 font-semibold">8.35%</td>
//             <td className="border px-4 py-2 font-semibold">₹0 (Limited Offer)</td>
//             <td className="border px-4 py-2 font-semibold">Digital process, instant approvals</td>
//           </tr>
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default ComparisonCharts;
import React from "react";

const ComparisonCharts = () => {
  return (
    <div className="overflow-x-auto p-16 font-helvetica">
      <div className="flex justify-center items-center ">
        <img
          src="/assets/HomePage/CreditScore.svg"
          alt="Credit Score"
          className="mb-10 cursor-pointer"
        />
      </div>

      <h2 className="text-2xl font-bold mb-3 text-[#1B1B3A]">
        Competitor Banks Chart for Home Loan Interest Rates in 2025
      </h2>
      <h2 className="text-base font-bold mb-3 text-[#00CDE5]">
        How Best Loans Stands Out
      </h2>
      <ul className="list-disc list-inside mb-5 text-gray-700">
        <li>Lowest interest rate at 8.35%.</li>
        <li>Fully digital and paperless process.</li>
        <li>Personalized support from experienced advisors.</li>
      </ul>
      <table className="min-w-full bg-white border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-4 py-2 text-left">Bank</th>
            <th className="border px-4 py-2 text-left">Interest Rate (2025)</th>
            <th className="border px-4 py-2 text-left">Features</th>
            <th className="border px-4 py-2 text-left">Apply Now</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border px-4 py-2">
              <img src="/assets/HomePage/SBISmall.png" alt="" />
              SBI Home Loans{" "}
            </td>
            <td className="border px-4 py-2">8.45%</td>
            <td className="border px-4 py-2">
              Large network, reliable services
            </td>
            <td className="border px-4 py-2 text-center">
            <button className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-white px-3 py-1 rounded hover:from-[#C69347] hover:via-[#F4DA99] hover:to-[#BA8F40] transition">
            Apply Now
              </button>
            </td>
          </tr>
          <tr>
            <td className="border px-4 py-2">
              <img src="/assets/HomePage/HDFCSmall.png" alt="" />
              HDFC Home Loans
            </td>
            <td className="border px-4 py-2">8.50%</td>
            <td className="border px-4 py-2">Flexible repayment plans</td>
            <td className="border px-4 py-2 text-center">
            <button className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-white px-3 py-1 rounded hover:from-[#C69347] hover:via-[#F4DA99] hover:to-[#BA8F40] transition">
            Apply Now
              </button>
            </td>{" "}
          </tr>
          <tr>
            <td className="border px-4 py-2">
              <img
                src="/assets/HomePage/ICICISmall.png"
                alt=""
                className="h-[44px] w-[44px]"
              />
              ICICI Bank
            </td>
            <td className="border px-4 py-2">8.60%</td>
            <td className="border px-4 py-2">
              Quick approvals, online application
            </td>
            <td className="border px-4 py-2 text-center">
            <button className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-white px-3 py-1 rounded hover:from-[#C69347] hover:via-[#F4DA99] hover:to-[#BA8F40] transition">
            Apply Now
              </button>
            </td>{" "}
          </tr>
          <tr>
            <td className="border px-4 py-2">
              <img
                src="/assets/HomePage/AXISSmall.png"
                alt=""
                className="h-[44px] w-[44px]"
              />
              Axis Bank
            </td>
            <td className="border px-4 py-2">8.55%</td>
            <td className="border px-4 py-2">
              Attractive balance transfer options
            </td>
            <td className="border px-4 py-2 text-center">
            <button className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-white px-3 py-1 rounded hover:from-[#C69347] hover:via-[#F4DA99] hover:to-[#BA8F40] transition">
            Apply Now
              </button>
            </td>{" "}
          </tr>
          <tr>
            <td className="border px-4 py-2">
              <img
                src="/assets/HomePage/CANARASmall.png"
                alt=""
                className="h-[44px] w-[44px]"
              />
              Canara Bank
            </td>
            <td className="border px-4 py-2">8.40% p.a. to 11.75% p.a. </td>
            <td className="border px-4 py-2">
              Attractive balance transfer options
            </td>
            <td className="border px-4 py-2 text-center">
            <button className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-white px-3 py-1 rounded hover:from-[#C69347] hover:via-[#F4DA99] hover:to-[#BA8F40] transition">
            Apply Now
              </button>
            </td>{" "}
          </tr>
          <tr className="bg-green-100">
            <td className="border px-4 py-2 font-semibold">
              <img
                src="/assets/Loader/Loader.png"
                alt=""
                className="h-[44px] w-[44px]"
              />
              Best Loans
            </td>
            <td className="border px-4 py-2 font-semibold">8.35%</td>
            <td className="border px-4 py-2 font-semibold">
              Digital process, instant approvals
            </td>
            <td className="border px-4 py-2 text-center">
              <button className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-white px-3 py-1 rounded hover:from-[#C69347] hover:via-[#F4DA99] hover:to-[#BA8F40] transition">
                Apply Now
              </button>
            </td>
          </tr>
        </tbody>
      </table>
      <div className="flex justify-center items-center mt-10">
        <img
          src="/assets/HomePage/CreditScore.svg"
          alt="Credit Score"
          className="mb-10 cursor-pointer"
        />
      </div>
      {/* <div>
        <h2 className="text-2xl font-bold mb-3 text-[#1B1B3A]">
          Benefits of Availing a Home Loan
        </h2>
        <p className="mb-10">
          Some of the main benefits of availing a home loan are mentioned below:
        </p>
        <ul className="list-disc">
          <li>
            <strong>Rent need not be Paid</strong> - Since the rent in many
            cities is high, availing a home loan will ensure that no rent needs
            to be paid.
          </li>
          <li>
            <strong>Capital Appreciation</strong> - Over time, the value of the
            property will increase.
          </li>
          <li>
            <strong>Long Repayment Tenure</strong> - Lenders may offer home
            loans with a repayment tenure of up to 30 years. This will ensure
            that the EMIs will be low.
          </li>
          <li>
            <strong>Easier to Buy a Home</strong> - Since the down payment is
            low and the remaining amount can be paid in EMIs, it is easier to
            purchase a house.
          </li>
          <li>
            <strong>Balance Transfer</strong> - You can transfer the balance to
            another lender in case they offer home loans at lower interest
            rates.
          </li>
          <li>
            <strong>Prepayment Charges</strong> - No prepayment charges will be
            levied in the case of a home loan.
          </li>
          <li>
            <strong>Tax Benefits</strong> - Tax benefits can be availed in case
            you opt for a home loan.
          </li>
        </ul>
      </div> */}
    </div>
  );
};

export default ComparisonCharts;
