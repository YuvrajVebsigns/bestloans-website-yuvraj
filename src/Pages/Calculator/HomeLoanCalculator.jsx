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
//     <div className="bg-white py-8 px-4 md:px-8 font-montserrat">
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
import React, { useState } from "react";
import Header from "../../Components/Header";
import Footer from "../../Components/Footer";
import ApplyLoanBanner from "../../Components/ApplyLoanBanner";
import { motion } from "framer-motion";

const HomeLoanCalculator = () => {
  const [applicantType, setApplicantType] = useState("justMe");
  const [coApplicantIncome, setCoApplicantIncome] = useState(0);
  const [grossIncome, setGrossIncome] = useState(0);
  const [existingEMI, setExistingEMI] = useState(0);
  const [coApplicantEMI, setCoApplicantEMI] = useState(0);
  const [loanTerm, setLoanTerm] = useState(20);
  const [interestRate, setInterestRate] = useState(8.6);
  const [maxLoanAmount, setMaxLoanAmount] = useState(0);
  const [monthlyPayment, setMonthlyPayment] = useState(0);

  const calculateLoanEligibility = () => {
    const FOIR = 0.6;
    let totalIncome = grossIncome;
    let totalExistingEMI = existingEMI;

    if (applicantType === "meAndCoApplicant") {
      totalIncome += coApplicantIncome;
      totalExistingEMI += coApplicantEMI;
    }

    const maxAllowableEMI = totalIncome * FOIR - totalExistingEMI;

    if (maxAllowableEMI <= 0) {
      setMaxLoanAmount(0);
      setMonthlyPayment(0);
      return;
    }

    const monthlyRate = interestRate / 100 / 12;
    const termInMonths = loanTerm * 12;

    const loanAmount =
      (maxAllowableEMI * (Math.pow(1 + monthlyRate, termInMonths) - 1)) /
      (monthlyRate * Math.pow(1 + monthlyRate, termInMonths));

    const calculatedEMI = maxAllowableEMI.toFixed(2);

    setMaxLoanAmount(loanAmount.toFixed(2));
    setMonthlyPayment(calculatedEMI);
  };

  return (
    <div>
      <Header style={{ backgroundColor: "#ffffff", color: "black" }} />

      <div
        className="relative font-montserrat bg-cover bg-center bg-no-repeat h-[312px] mt-24 flex items-center justify-center"
        style={{
          backgroundImage: `url('/assets/HomePage/BannerHeader.jpg')`, // Replace with your actual background image URL
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-[#1B1B3A] bg-opacity-50"></div>

        {/* Content */}
        <div className="relative z-10 text-center text-white">
          <h1 className="text-5xl font-bold mb-3">Home Loan Calculator</h1>
          <p className="text-base font-semibold">
            <span className="text-gray-300">Home</span> &gt;&nbsp;
            <span className="text-[#00CDE5]">Home Loan Calculator</span>
          </p>
        </div>
      </div>
      <div className="bg-white py-8 px-4 md:px-8 font-montserrat ">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center">
          {/* Left Section - Image */}
          <div className="pl-8 flex justify-center items-center mb-6 md:mb-0">
            <motion.img
              src="/assets/Calculator/Calculate.jpg"
              alt="Loan Representative"
              className="h-[45vh] md:h-[130vh] w-full md:w-[590px] object-cover"
              initial={{ opacity: 0, x: -100 }} // Starts off-screen to the left
              animate={{ opacity: 1, x: 0 }} // Moves to its original position
              transition={{ duration: 0.8, ease: "easeOut" }} // Smooth transition effect
            />
          </div>

          {/* Right Section - Calculator */}
          <div
            className="md:w-1/2 text-white p-6 h-[130vh] w-full relative"
            style={{
              backgroundImage: "url('/assets/Calculator/CalculatorForm.png')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-[#33315B] opacity-70 z-0"></div>
            <div className="relative z-10 flex justify-center items-center min-h-full">
              <div
                className="bg-white p-8 opacity-100 w-full md:w-[500px] text-black flex flex-col justify-between"
                style={{
                  minHeight: "100vh",
                  height: "auto",
                }}
              >
                <h2 className="text-2xl font-bold mb-6 text-center">
                  How Much Do You Need?
                </h2>

                {/* Radio Buttons Section */}
                <div className="flex justify-center items-center mb-6 space-x-4">
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="applicantType"
                      value="justMe"
                      checked={applicantType === "justMe"}
                      onChange={(e) => setApplicantType(e.target.value)}
                      className="w-5 h-5 appearance-none border-2 border-[#33315B] rounded-full checked:bg-[#33315B] checked:border-[#33315B] cursor-pointer"
                    />
                    <span className="text-lg font-medium">Just Me</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="applicantType"
                      value="meAndCoApplicant"
                      checked={applicantType === "meAndCoApplicant"}
                      onChange={(e) => setApplicantType(e.target.value)}
                      className="w-5 h-5 appearance-none border-2 border-[#33315B] rounded-full checked:bg-[#33315B] checked:border-[#33315B] cursor-pointer"
                    />
                    <span className="text-lg font-medium">
                      Me & Co-Applicant
                    </span>
                  </label>
                </div>

                {/* Conditional Rendering for Gross Income */}
                <div className="mb-4 w-full">
                  <label className="block text-lg font-medium text-black">
                    Gross Monthly Income (₹)
                  </label>
                  <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4 mt-2">
                    {applicantType === "meAndCoApplicant" ? (
                      <>
                        <div className="flex-1">
                          <label className="block text-lg font-medium text-black">
                            Me
                          </label>
                          <input
                            type="number"
                            value={grossIncome}
                            onChange={(e) =>
                              setGrossIncome(Number(e.target.value))
                            }
                            className="w-full mt-2 border border-gray-300 p-2 rounded-md"
                          />
                        </div>
                        <div className="flex-1">
                          <label className="block text-lg font-medium text-black">
                            Co-App.
                          </label>
                          <input
                            type="number"
                            value={coApplicantIncome}
                            onChange={(e) =>
                              setCoApplicantIncome(Number(e.target.value))
                            }
                            className="w-full mt-2 border border-gray-300 p-2 rounded-md"
                          />
                        </div>
                      </>
                    ) : (
                      <div className="flex-1">
                        <input
                          type="number"
                          value={grossIncome}
                          onChange={(e) =>
                            setGrossIncome(Number(e.target.value))
                          }
                          className="w-full mt-2 border border-gray-300 p-2 rounded-md"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Conditional Rendering for Existing EMI */}
                <div className="mb-4 w-full">
                  <label className="block text-lg font-medium text-black">
                    Existing EMI (₹ per month)
                  </label>
                  <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4 mt-2">
                    {applicantType === "meAndCoApplicant" ? (
                      <>
                        <div className="flex-1">
                          <label className="block text-lg font-medium text-black">
                            Me
                          </label>
                          <input
                            type="number"
                            value={existingEMI}
                            onChange={(e) =>
                              setExistingEMI(Number(e.target.value))
                            }
                            className="w-full mt-2 border border-gray-300 p-2 rounded-md"
                          />
                        </div>
                        <div className="flex-1">
                          <label className="block text-lg font-medium text-black">
                            Co-App.
                          </label>
                          <input
                            type="number"
                            value={coApplicantEMI}
                            onChange={(e) =>
                              setCoApplicantEMI(Number(e.target.value))
                            }
                            className="w-full mt-2 border border-gray-300 p-2 rounded-md"
                          />
                        </div>
                      </>
                    ) : (
                      <div className="flex-1">
                        <input
                          type="number"
                          value={existingEMI}
                          onChange={(e) =>
                            setExistingEMI(Number(e.target.value))
                          }
                          className="w-full mt-2 border border-gray-300 p-2 rounded-md"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Loan Term Slider */}
                <div className="mb-4 w-full">
                  <label className="block text-lg font-medium text-black">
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
                  <label className="block text-lg font-medium text-black">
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
                <div className="bg-white text-[#1B1B3A] p-4 rounded-lg mb-6 w-full">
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
                  className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-white px-6 py-2 font-semibold hover:opacity-90 transition-all duration-300 h-[55px] w-full flex items-center justify-center space-x-2"
                >
                  <span className="text-[14px] uppercase mr-5">Calculate</span>
                  <span className="font-extralight opacity-50">|</span>
                  <ChevronsRight className="w-5 h-5 text-white" />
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
