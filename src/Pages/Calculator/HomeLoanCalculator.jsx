// import { ChevronsRight } from "lucide-react";
// import React, { useState } from "react";

// const HomeLoanCalculator = () => {
//   const [applicantType, setApplicantType] = useState("justMe"); // Default to "justMe"
//   const [coApplicantIncome, setCoApplicantIncome] = useState(0); // Co-applicant's income
//   const [grossIncome, setGrossIncome] = useState(0); // Gross Monthly Income
//   const [existingEMI, setExistingEMI] = useState(0); // Existing EMI
//   const [coApplicantEMI, setCoApplicantEMI] = useState(0); // Co-applicant's EMI (Add this line)
//   const [loanTerm, setLoanTerm] = useState(20); // Loan term in years
//   const [interestRate, setInterestRate] = useState(8.6); // Interest rate
//   const [maxLoanAmount, setMaxLoanAmount] = useState(0);
//   const [monthlyPayment, setMonthlyPayment] = useState(0);

//   const calculateLoanEligibility = () => {
//     const FOIR = 0.6; // FOIR percentage (e.g., 60%)
//     let totalIncome = grossIncome;
//     let totalExistingEMI = existingEMI;

//     // If "Me & Co-Applicant" is selected, add co-applicant's data
//     if (applicantType === "meAndCoApplicant") {
//       totalIncome += coApplicantIncome;
//       totalExistingEMI += coApplicantEMI; // Now coApplicantEMI is accessible as a state
//     }

//     // Calculate the remaining EMI capacity
//     const maxAllowableEMI = totalIncome * FOIR - totalExistingEMI;

//     console.log("Total Gross Income:", totalIncome);
//     console.log("Total Existing EMI:", totalExistingEMI);
//     console.log("Max Allowable EMI:", maxAllowableEMI);

//     if (maxAllowableEMI <= 0) {
//       console.log(
//         "Max Allowable EMI is <= 0, setting loan amount and EMI to 0."
//       );
//       setMaxLoanAmount(0);
//       setMonthlyPayment(0);
//       return;
//     }

//     // Ensure maxAllowableEMI is positive
//     if (isNaN(maxAllowableEMI) || maxAllowableEMI <= 0) {
//       console.error("Invalid EMI calculation, check input values.");
//       return;
//     }

//     const monthlyRate = interestRate / 100 / 12; // Monthly interest rate
//     const termInMonths = loanTerm * 12; // Loan term in months

//     // Calculate the maximum loan amount using the EMI formula
//     const loanAmount =
//       (maxAllowableEMI * (Math.pow(1 + monthlyRate, termInMonths) - 1)) /
//       (monthlyRate * Math.pow(1 + monthlyRate, termInMonths));

//     const calculatedEMI = maxAllowableEMI.toFixed(2); // EMI for max loan amount

//     console.log("Calculated Loan Amount:", loanAmount.toFixed(2));
//     console.log("Calculated EMI:", calculatedEMI);

//     setMaxLoanAmount(loanAmount.toFixed(2));
//     setMonthlyPayment(calculatedEMI);
//   };

//   return (
//     <div className="bg-white py-8 px-4 md:px-8 font-helvetica">
//       <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center">
//         {/* Left Section - Image */}
//         <div className="pl-8 flex justify-center items-center">
//           <img
//             src="/assets/Calculator/CalculatorImageLeft.jpg"
//             alt="Loan Representative"
//             className="h-[130vh] w-[590px]"
//           />
//         </div>

//         {/* Right Section - Calculator */}
//         <div
//           className="md:w-1/2 text-white p-6 h-[130vh] w-[590px] relative"
//           style={{
//             backgroundImage: "url('/assets/Calculator/CalculatorForm.png')",
//             backgroundSize: "cover",
//             backgroundPosition: "center",
//           }}
//         >
//           <div className="absolute inset-0 bg-[#00CDE5] opacity-70 z-0"></div>
//           <div className="relative z-10 flex justify-center items-center min-h-full">
//             <div
//               className="bg-white p-8 opacity-100 w-[500px] text-black flex flex-col justify-between"
//               style={{
//                 minHeight: "100vh", // Ensure the container takes at least full viewport height
//                 height: "auto", // Allow height to adjust based on content
//               }}
//             >
//               <h2 className="text-2xl font-bold mb-6 text-center">
//                 How Much Do You Need?
//               </h2>

//               {/* Radio Buttons Section */}
//               <div className="flex justify-center items-center mb-6 space-x-4">
//                 <label className="flex items-center space-x-2">
//                   <input
//                     type="radio"
//                     name="applicantType"
//                     value="justMe"
//                     checked={applicantType === "justMe"}
//                     onChange={(e) => setApplicantType(e.target.value)}
//                     className="w-5 h-5 appearance-none border-2 border-[#00CDE5] rounded-full checked:bg-[#00CDE5] checked:border-[#00CDE5] cursor-pointer"
//                   />
//                   <span className="text-lg font-medium">Just Me</span>
//                 </label>
//                 <label className="flex items-center space-x-2">
//                   <input
//                     type="radio"
//                     name="applicantType"
//                     value="meAndCoApplicant"
//                     checked={applicantType === "meAndCoApplicant"}
//                     onChange={(e) => setApplicantType(e.target.value)}
//                     className="w-5 h-5 appearance-none border-2 border-[#00CDE5] rounded-full checked:bg-[#00CDE5] checked:border-[#00CDE5] cursor-pointer"
//                   />
//                   <span className="text-lg font-medium">Me & Co-Applicant</span>
//                 </label>
//               </div>

//               {/* Conditional Rendering for Gross Income */}
//               <div className="mb-4 w-full">
//                 <label className="block text-lg font-medium text-black">
//                   Gross Monthly Income (₹)
//                 </label>
//                 <div className="flex space-x-4 mt-2">
//                   {applicantType === "meAndCoApplicant" ? (
//                     <>
//                       <div className="flex-1">
//                         <label className="block text-lg font-medium text-black">
//                           Me
//                         </label>
//                         <input
//                           type="number"
//                           value={grossIncome}
//                           onChange={(e) =>
//                             setGrossIncome(Number(e.target.value))
//                           }
//                           className="w-full mt-2 border border-gray-300 p-2 rounded-md"
//                         />
//                       </div>
//                       <div className="flex-1">
//                         <label className="block text-lg font-medium text-black">
//                           Co-App.
//                         </label>
//                         <input
//                           type="number"
//                           value={coApplicantIncome}
//                           onChange={(e) =>
//                             setCoApplicantIncome(Number(e.target.value))
//                           }
//                           className="w-full mt-2 border border-gray-300 p-2 rounded-md"
//                         />
//                       </div>
//                     </>
//                   ) : (
//                     <div className="flex-1">
//                       <input
//                         type="number"
//                         value={grossIncome}
//                         onChange={(e) => setGrossIncome(Number(e.target.value))}
//                         className="w-full mt-2 border border-gray-300 p-2 rounded-md"
//                       />
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {/* Conditional Rendering for Existing EMI */}
//               <div className="mb-4 w-full">
//                 <label className="block text-lg font-medium text-black">
//                   Existing EMI (₹ per month)
//                 </label>
//                 <div className="flex space-x-4 mt-2">
//                   {applicantType === "meAndCoApplicant" ? (
//                     <>
//                       <div className="flex-1">
//                         <label className="block text-lg font-medium text-black">
//                           Me
//                         </label>
//                         <input
//                           type="number"
//                           value={existingEMI}
//                           onChange={(e) =>
//                             setExistingEMI(Number(e.target.value))
//                           }
//                           className="w-full mt-2 border border-gray-300 p-2 rounded-md"
//                         />
//                       </div>
//                       <div className="flex-1">
//                         <label className="block text-lg font-medium text-black">
//                           Co-App.
//                         </label>
//                         <input
//                           type="number"
//                           value={coApplicantEMI}
//                           onChange={(e) =>
//                             setCoApplicantEMI(Number(e.target.value))
//                           }
//                           className="w-full mt-2 border border-gray-300 p-2 rounded-md"
//                         />
//                       </div>
//                     </>
//                   ) : (
//                     <div className="flex-1">
//                       <input
//                         type="number"
//                         value={existingEMI}
//                         onChange={(e) => setExistingEMI(Number(e.target.value))}
//                         className="w-full mt-2 border border-gray-300 p-2 rounded-md"
//                       />
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {/* Loan Term Slider */}
//               <div className="mb-4 w-full">
//                 <label className="block text-lg font-medium text-black">
//                   Loan Term (Years)
//                 </label>
//                 <input
//                   type="range"
//                   min="1"
//                   max="25"
//                   value={loanTerm}
//                   onChange={(e) => setLoanTerm(Number(e.target.value))}
//                   className="w-full mt-2 h-[5px] appearance-none"
//                   style={{
//                     background: `linear-gradient(to right, #00CDE5 ${
//                       ((loanTerm - 1) / 24) * 100
//                     }%, #e0e0e0 0%)`,
//                   }}
//                 />
//                 <p className="text-right mt-2 text-black">{loanTerm} Year(s)</p>
//               </div>

//               {/* Interest Rate Slider */}
//               <div className="mb-4 w-full">
//                 <label className="block text-lg font-medium text-black">
//                   Interest Rate (%)
//                 </label>
//                 <input
//                   type="range"
//                   min="1"
//                   max="100"
//                   value={interestRate}
//                   onChange={(e) => setInterestRate(Number(e.target.value))}
//                   className="w-full mt-2 h-[5px] appearance-none"
//                   style={{
//                     background: `linear-gradient(to right, #00CDE5 ${
//                       ((interestRate - 1) / 99) * 100
//                     }%, #e0e0e0 0%)`,
//                   }}
//                 />
//                 <p className="text-right mt-2 text-black">{interestRate}%</p>
//               </div>

//               {/* Results */}
//               <div className="bg-white text-[#1B1B3A] p-4 rounded-lg mb-6 w-full">
//                 <div className="flex justify-between font-bold">
//                   <span>Eligible Loan Amount:</span>
//                   <span>₹{maxLoanAmount}</span>
//                 </div>
//                 <hr className="my-4 border-t border-gray-300" />
//                 <div className="flex justify-between font-bold">
//                   <span>EMI:</span>
//                   <span>₹{monthlyPayment}</span>
//                 </div>
//               </div>

//               {/* Calculate Button */}
//               <button
//                 onClick={calculateLoanEligibility}
//                 className="bg-[#00CDE5] gap-[4px] text-white px-6 py-2 font-semibold hover:bg-[#00c3e3] h-[55px] w-full flex items-center justify-center space-x-2"
//               >
//                 <span className="text-[14px] uppercase mr-5">Calculate</span>
//                 <span className="font-extralight opacity-50">|</span>
//                 <ChevronsRight className="w-5 h-5 text-white" />
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HomeLoanCalculator;

import { ChevronsRight } from "lucide-react";
import React, { useState, useEffect } from "react";
import Header from "../../Components/Header";
import Footer from "../../Components/Footer";
import ApplyLoanBanner from "../../Components/ApplyLoanBanner";
import { motion } from "framer-motion";
import CreditDonutChart from "../CreditDonutChart/CreditDonutChart";
import { toast } from "react-toastify";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
ChartJS.register(ArcElement, Tooltip, Legend);

import "chart.js/auto";
import SEO from "../../Components/SEO";

const HomeLoanCalculator = () => {
  // const [applicantType, setApplicantType] = useState("justMe");
  // const [coApplicantIncome, setCoApplicantIncome] = useState(0);
  // const [grossIncome, setGrossIncome] = useState(0);
  // const [existingEMI, setExistingEMI] = useState(0);
  // const [coApplicantEMI, setCoApplicantEMI] = useState(0);
  // const [loanTerm, setLoanTerm] = useState(20);
  // const [interestRate, setInterestRate] = useState(8.6);
  // const [maxLoanAmount, setMaxLoanAmount] = useState(0);
  // const [monthlyPayment, setMonthlyPayment] = useState(0);

  // const calculateLoanEligibility = () => {
  //   const FOIR = 0.6;
  //   let totalIncome = grossIncome;
  //   let totalExistingEMI = existingEMI;

  //   if (applicantType === "meAndCoApplicant") {
  //     totalIncome += coApplicantIncome;
  //     totalExistingEMI += coApplicantEMI;
  //   }

  //   const maxAllowableEMI = totalIncome * FOIR - totalExistingEMI;

  //   if (maxAllowableEMI <= 0) {
  //     setMaxLoanAmount(0);
  //     setMonthlyPayment(0);
  //     return;
  //   }

  //   const monthlyRate = interestRate / 100 / 12;
  //   const termInMonths = loanTerm * 12;

  //   const loanAmount =
  //     (maxAllowableEMI * (Math.pow(1 + monthlyRate, termInMonths) - 1)) /
  //     (monthlyRate * Math.pow(1 + monthlyRate, termInMonths));

  //   const calculatedEMI = maxAllowableEMI.toFixed(2);

  //   setMaxLoanAmount(loanAmount.toFixed(2));
  //   setMonthlyPayment(calculatedEMI);
  // };

  // const data = {
  //   labels: ["Loan Amount", "Total Interest"],
  //   datasets: [
  //     {
  //       data: [100000, 3832],
  //       backgroundColor: ["#FFA500", "#7B61FF"],
  //       hoverBackgroundColor: ["#FFA500", "#7B61FF"],
  //     },
  //   ],
  // };

  // const options = {
  //   cutout: "70%",
  //   plugins: {
  //     legend: {
  //       display: false,
  //     },
  //   },
  // };
  const [applicantType, setApplicantType] = useState("justMe");
  const [coApplicantIncome, setCoApplicantIncome] = useState(0);
  const [grossIncome, setGrossIncome] = useState(0);
  const [existingEMI, setExistingEMI] = useState(0);
  const [coApplicantEMI, setCoApplicantEMI] = useState(0);
  const [loanTerm, setLoanTerm] = useState(20);
  const [interestRate, setInterestRate] = useState(8.15);
  const [maxLoanAmount, setMaxLoanAmount] = useState(0);
  const [monthlyPayment, setMonthlyPayment] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalPayableAmount, setTotalPayableAmount] = useState(0);

  // Recalculate chart data when maxLoanAmount or totalInterest changes
  const [chartData, setChartData] = useState({
    labels: ["Loan Amount", "Total Interest"],
    datasets: [
      {
        data: [maxLoanAmount, totalInterest],
        backgroundColor: ["#FFA500", "#7B61FF"],
        hoverBackgroundColor: ["#FFA500", "#7B61FF"],
      },
    ],
  });

  // useEffect to update chart data when state changes
  useEffect(() => {
    setChartData({
      labels: ["Loan Amount", "Total Interest"],
      datasets: [
        {
          data: [maxLoanAmount, totalInterest], // Using the updated state values
          backgroundColor: ["#FFA500", "#7B61FF"],
          hoverBackgroundColor: ["#FFA500", "#7B61FF"],
        },
      ],
    });
  }, [maxLoanAmount, totalInterest]); // Recalculate chart data when maxLoanAmount or totalInterest changes

  const calculateLoanEligibility = () => {
    const FOIR = 0.6;
    let totalIncome = grossIncome;
    let totalExistingEMI = existingEMI;

    console.log("Before Calculation:");
    console.log("Gross Income:", grossIncome);
    console.log("Existing EMI:", existingEMI);

    // Adjust for co-applicant
    if (applicantType === "meAndCoApplicant") {
      totalIncome += coApplicantIncome;
      totalExistingEMI += coApplicantEMI;
    }

    // Calculate max allowable EMI
    const maxAllowableEMI = totalIncome * FOIR - totalExistingEMI;

    console.log("Calculated maxAllowableEMI:", maxAllowableEMI);

    // Check if the maxAllowableEMI is valid
    if (maxAllowableEMI <= 0) {
      // Improved error message
      toast.error(
        "Your income and existing EMI obligations are too high. Please check the details or reduce your existing EMIs."
      );
      setMaxLoanAmount(0);
      setMonthlyPayment(0);
      setTotalInterest(0);
      setTotalPayableAmount(0);
      return;
    }

    try {
      const monthlyRate = interestRate / 100 / 12;
      const termInMonths = loanTerm * 12;

      const loanAmount =
        (maxAllowableEMI * (Math.pow(1 + monthlyRate, termInMonths) - 1)) /
        (monthlyRate * Math.pow(1 + monthlyRate, termInMonths));

      const calculatedEMI = maxAllowableEMI.toFixed(2); // Round to 2 decimal places

      // Total Payable Amount = EMI * Term in months
      const totalPayableAmount = (calculatedEMI * termInMonths).toFixed(2);

      // Total Interest = Total Payable Amount - Loan Amount
      const totalInterest = (totalPayableAmount - loanAmount).toFixed(2);

      console.log("Loan Amount:", loanAmount);
      console.log("Calculated EMI:", calculatedEMI);
      console.log("Total Payable Amount:", totalPayableAmount);
      console.log("Total Interest:", totalInterest);

      // Update states with calculated values
      setMaxLoanAmount(loanAmount.toFixed(2));
      setMonthlyPayment(calculatedEMI);
      setTotalInterest(totalInterest);
      setTotalPayableAmount(totalPayableAmount);
    } catch (error) {
      toast.error("An error occurred while calculating your loan eligibility.");
      console.error("Error in loan calculation: ", error);
    }
  };

  // Default chart data for Loan Amount and Total Interest (Calculated on render)
  const options = {
    cutout: "70%",
    plugins: {
      legend: {
        display: false,
      },
    },
  };

  return (
    <div className="text-[18px]">
      {/* ✅ Add SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />
      <Header style={{ backgroundColor: "#ffffff", color: "black" }} />

      {/* <div
        className="relative font-helvetica bg-cover bg-center bg-no-repeat h-[312px] mt-24 flex items-center justify-center"
        style={{
          backgroundImage: `url('/assets/HomePage/BannerHeader.jpg')`, // Replace with your actual background image URL
        }}
      >
       
        <div className="absolute inset-0 bg-[#1B1B3A] bg-opacity-50"></div>

        
        <div className="relative z-10 text-center text-white">
          <h1 className="text-5xl font-bold mb-3">Home Loan Calculator</h1>
          <p className="text-base font-semibold">
            <span className="text-gray-300">Home</span> &gt;&nbsp;
            <span className="text-[#00CDE5]">Home Loan Calculator</span>
          </p>
        </div>
      </div> */}
      <div className="bg-white py-8 px-4 md:px-8 font-helvetica mt-32">
        <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center">
          {/* Left Section - Image */}
          <div className="pl-4 sm:pl-6 md:pl-8 flex justify-center items-center mb-6 md:mb-0 w-full">
            <div className="bg-blue-50 w-full max-w-lg mx-auto px-4 sm:px-6 py-6 rounded-lg">
              <div className="flex flex-col items-center">
                {/* Donut Chart Section */}
                <div className="flex flex-col justify-center items-center mb-6 w-full">
                  <div className="relative w-[200px] h-[200px] sm:w-[250px] sm:h-[250px] md:w-[300px] md:h-[300px] flex items-center justify-center">
                    <Doughnut
                      data={chartData}
                      options={options}
                      className="w-full h-full"
                    />
                    {/* Centered Text Inside Donut */}
                    <div className="absolute inset-0 flex flex-col justify-center items-center">
                      <span className="text-base sm:text-lg font-bold">
                        ₹ {maxLoanAmount}
                      </span>
                    </div>
                  </div>

                  {/* Text Under Donut */}
                  <div className="mt-3 sm:mt-4 text-center">
                    <p className="text-base sm:text-lg font-semibold text-gray-800">
                      Total Payable Amount
                    </p>
                    <p className="text-lg sm:text-xl font-bold text-[#33315B]">
                      ₹ {totalPayableAmount}
                    </p>
                  </div>
                </div>

                {/* Loan Details Section */}
                <div className="w-full text-center mt-6 sm:mt-8">
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3 sm:mb-4">
                    Your Monthly Loan EMI
                  </h2>
                  <p className="text-lg sm:text-xl text-[#33315B] font-bold mb-4 sm:mb-6">
                    ₹ {monthlyPayment}
                  </p>
                  <ul className="text-gray-700 space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                    <li className="flex items-center justify-center text-sm sm:text-base">
                      <span className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-[#FFA500] mr-2"></span>
                      <span>Loan Amount: ₹ {maxLoanAmount}</span>
                    </li>
                    <li className="flex items-center justify-center text-sm sm:text-base">
                      <span className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-[#7B61FF] mr-2"></span>
                      <span>Total Interest: ₹ {totalInterest}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right Section - Calculator */}
          <div
            className="w-full md:w-1/2 text-white p-4 sm:p-6 h-auto md:h-[130vh] relative"
            style={{
              backgroundImage: "url('/assets/Calculator/CalculatorForm.png')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-[#33315B] opacity-70 z-0"></div>

            {/* Form Container */}
            <div className="relative z-10 flex justify-center items-center min-h-full">
              <div
                className="bg-white p-6 sm:p-8 opacity-100 w-full max-w-md md:w-[500px] text-black flex flex-col justify-between"
                style={{ minHeight: "100vh", height: "auto" }}
              >
                <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-center">
                  How Much Do You Need?
                </h2>

                {/* Radio Buttons Section */}
                <div className="flex justify-center items-center mb-4 sm:mb-6 space-x-3 sm:space-x-4">
                  <label className="flex items-center space-x-2 text-sm sm:text-lg">
                    <input
                      type="radio"
                      name="applicantType"
                      value="justMe"
                      checked={applicantType === "justMe"}
                      onChange={(e) => setApplicantType(e.target.value)}
                      className="w-4 sm:w-5 h-4 sm:h-5 appearance-none border-2 border-[#33315B] rounded-full checked:bg-[#33315B] checked:border-[#33315B] cursor-pointer"
                    />
                    <span>Just Me</span>
                  </label>
                  <label className="flex items-center space-x-2 text-sm sm:text-lg">
                    <input
                      type="radio"
                      name="applicantType"
                      value="meAndCoApplicant"
                      checked={applicantType === "meAndCoApplicant"}
                      onChange={(e) => setApplicantType(e.target.value)}
                      className="w-4 sm:w-5 h-4 sm:h-5 appearance-none border-2 border-[#33315B] rounded-full checked:bg-[#33315B] checked:border-[#33315B] cursor-pointer"
                    />
                    <span>Me & Co-Applicant</span>
                  </label>
                </div>

                {/* Gross Income Input */}
                <div className="mb-4 w-full">
                  <label className="block text-sm sm:text-lg font-medium text-black">
                    Gross Monthly Income (₹)
                  </label>
                  <div className="flex flex-col md:flex-row space-y-3 md:space-y-0 md:space-x-3 mt-2">
                    {applicantType === "meAndCoApplicant" ? (
                      <>
                        <div className="flex-1">
                          <label className="block text-sm sm:text-lg font-medium text-black">
                            Me
                          </label>
                          <input
                            type="number"
                            value={grossIncome === 0 ? "" : grossIncome} // Show empty input instead of 0
                            onChange={(e) => {
                              const value = e.target.value;
                              setGrossIncome(value === "" ? "" : Number(value)); // Allow empty input
                            }}
                            className="w-full mt-2 border border-gray-300 p-2 rounded-md"
                          />
                        </div>

                        <div className="flex-1">
                          <label className="block text-sm sm:text-lg font-medium text-black">
                            Co-App.
                          </label>
                          <input
                            type="number"
                            value={
                              coApplicantIncome === 0 ? "" : coApplicantIncome
                            } // Show empty input instead of 0
                            onChange={(e) => {
                              const value = e.target.value;
                              setCoApplicantIncome(
                                value === "" ? "" : Number(value)
                              ); // Allow empty input
                            }}
                            className="w-full mt-2 border border-gray-300 p-2 rounded-md"
                          />
                        </div>
                      </>
                    ) : (
                      <div className="flex-1">
                        <input
                          type="number"
                          value={grossIncome === 0 ? "" : grossIncome} // Allow empty input
                          onChange={(e) => {
                            const value = e.target.value;
                            setGrossIncome(value === "" ? "" : Number(value)); // Handle empty input
                          }}
                          className="w-full mt-2 border border-gray-300 p-2 rounded-md"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Existing EMI Input */}
                <div className="mb-4 w-full">
                  <label className="block text-sm sm:text-lg font-medium text-black">
                    Existing EMI (₹ per month)
                  </label>
                  <div className="flex flex-col md:flex-row space-y-3 md:space-y-0 md:space-x-3 mt-2">
                    {applicantType === "meAndCoApplicant" ? (
                      <>
                        <div className="flex-1">
                          <label className="block text-sm sm:text-lg font-medium text-black">
                            Me
                          </label>
                          <input
                            type="number"
                            value={existingEMI === 0 ? "" : existingEMI} // Show empty input instead of 0
                            onChange={(e) => {
                              const value = e.target.value;
                              setExistingEMI(value === "" ? "" : Number(value)); // Allow empty input
                            }}
                            className="w-full mt-2 border border-gray-300 p-2 rounded-md"
                          />
                        </div>

                        <div className="flex-1">
                          <label className="block text-sm sm:text-lg font-medium text-black">
                            Co-App.
                          </label>
                          <input
                            type="number"
                            value={coApplicantEMI === 0 ? "" : coApplicantEMI} // Show empty input instead of 0
                            onChange={(e) => {
                              const value = e.target.value;
                              setCoApplicantEMI(
                                value === "" ? "" : Number(value)
                              ); // Allow empty input
                            }}
                            className="w-full mt-2 border border-gray-300 p-2 rounded-md"
                          />
                        </div>
                      </>
                    ) : (
                      <div className="flex-1">
                        <input
                          type="number"
                          value={existingEMI === 0 ? "" : existingEMI} // Show empty input instead of 0
                          onChange={(e) => {
                            const value = e.target.value;
                            setExistingEMI(value === "" ? "" : Number(value)); // Allow empty input
                          }}
                          className="w-full mt-2 border border-gray-300 p-2 rounded-md"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Loan Term Slider */}
                <div className="mb-4 w-full">
                  <label className="block text-sm sm:text-lg font-medium text-black">
                    Loan Term (Years)
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="25"
                    value={loanTerm}
                    onChange={(e) => setLoanTerm(Number(e.target.value))}
                    className="w-full mt-2 h-[5px] appearance-none"
                    style={{
                      background: `linear-gradient(to right, #33315B ${
                        ((loanTerm - 1) / 24) * 100
                      }%, #e0e0e0 0%)`,
                    }}
                  />
                  <p className="text-right mt-2 text-black">
                    {loanTerm} Year(s)
                  </p>
                </div>

                {/* Interest Rate Slider */}
                <div className="mb-4 w-full">
                  <label className="block text-sm sm:text-lg font-medium text-black">
                    Interest Rate (%)
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="100"
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="w-full mt-2 h-[5px] appearance-none"
                    style={{
                      background: `linear-gradient(to right, #33315B ${
                        ((interestRate - 1) / 99) * 100
                      }%, #e0e0e0 0%)`,
                    }}
                  />
                  <p className="text-right mt-2 text-black">{interestRate}%</p>
                </div>

                {/* Results */}
                <div className="bg-white text-[#1B1B3A] p-4 rounded-lg mb-4 sm:mb-6 w-full">
                  <div className="flex justify-between font-bold">
                    <span>Eligible Loan Amount:</span>
                    <span>₹{maxLoanAmount}</span>
                  </div>
                  <hr className="my-4 border-t border-gray-300" />
                  <div className="flex justify-between font-bold">
                    <span>EMI:</span>
                    <span>₹{monthlyPayment}</span>
                  </div>
                </div>

                {/* Calculate Button */}
                <button
                  onClick={calculateLoanEligibility}
                  className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-[#2A2A5C] px-6 py-3 font-semibold hover:opacity-90 transition-all duration-300 w-full flex items-center justify-center"
                >
                  <span className="text-sm sm:text-base uppercase mr-3">
                    Calculate
                  </span>
                  <ChevronsRight className="w-5 h-5 text-[#2A2A5C]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ApplyLoanBanner />
      <Footer />
    </div>
  );
};

export default HomeLoanCalculator;
