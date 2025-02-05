import React, { useState } from "react";
import Footer from "../../Components/Footer";
import Header from "../../Components/Header";
import { ChevronsRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion"; // Import motion
import { useRef } from "react";
import { useInView } from "framer-motion";

const LowInterestRates = () => {
  const [selectedService, setSelectedService] = useState("Low Interest Rates");
  const navigate = useNavigate(); // Initialize useNavigate hook
  const [applicantType, setApplicantType] = useState("justMe");
  const [coApplicantIncome, setCoApplicantIncome] = useState(0);
  const [grossIncome, setGrossIncome] = useState(0);
  const [existingEMI, setExistingEMI] = useState(0);
  const [coApplicantEMI, setCoApplicantEMI] = useState(0);
  const [loanTerm, setLoanTerm] = useState(20);
  const [interestRate, setInterestRate] = useState(8.6);
  const [maxLoanAmount, setMaxLoanAmount] = useState(0);
  const [monthlyPayment, setMonthlyPayment] = useState(0);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { triggerOnce: true, threshold: 0.2 });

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

  const services = [
    {
      name: "Digital Process",
      path: "/digital-process",
    },
    {
      name: "Low Interest Rates",
      path: "/low-interest-rates",
    },
    {
      name: "Instant Approval",
      path: "/instant-approval",
    },
    {
      name: "Personalized Guidance",
      path: "/personalized-guidance",
    },
    {
      name: "Flexible Repayment Plans",
      path: "/flexible-repayment-plans",
    },
  ];

  const features = [
    "Instant Business Growth",
    "24/7 Quality Service",
    "Easy Customer Service",
    "Quality Cost Service",
  ];
  const leftSectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 120, damping: 15, delay: 0.3 },
    },
  };

  // Sidebar List - Staggered Appearance
  const listVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { staggerChildren: 0.2, ease: "easeOut" },
    },
  };

  // Sidebar List Items
  const listItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
  };

  // Image Animation - Delayed Fade-In
  const imageVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: "spring", stiffness: 90, damping: 12, delay: 0.6 },
    },
  };

  // Appointment Form - Sequential Reveal
  const formVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15, delay: 0.9 },
    },
  };

  // Quick Loan Card Animation
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15, delay: 0.5 },
    },
  };

  // Button Hover Effect
  const buttonVariants = {
    hover: { scale: 1.07, transition: { duration: 0.3 } },
  };

  // Text Animation
  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 80, damping: 12, delay: 0.2 },
    },
  };

  return (
    <div className="text-[18px]">
      <Header style={{ backgroundColor: "#ffffff", color: "black" }} />

      {/* Hero Section */}
      {/* <div
        className="relative font-helvetica bg-cover bg-center bg-no-repeat h-[200px] sm:h-[312px] mt-24 flex items-center justify-center"
        style={{
          backgroundImage: `url('/assets/HomePage/BannerHeader.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-[#1B1B3A] bg-opacity-50"></div>
        <div className="relative z-10 text-center text-white">
          <h1 className="text-3xl sm:text-5xl font-bold mb-3">
            Low Interest Rates
          </h1>
          <p className="text-sm sm:text-base font-semibold">
            <span className="text-gray-300">Home</span> &gt;&nbsp;
            <span className="text-gray-300">Services</span> &gt;&nbsp;
            <span className="text-[#00CDE5]">Low Interest Rates</span>
          </p>
        </div>
      </div> */}

      {/* Main Section */}
      <div className="flex flex-row mt-32 bg-white min-h-screen font-helvetica">
        {/* Left Section */}
        <motion.div
          ref={sectionRef}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="p-8 ml-16"
        >
          {/* Sidebar Services List */}
          <motion.div variants={listVariants} className="w-[300px] bg-gray-100">
            <motion.ul className="divide-y divide-gray-200">
              {services.map((service) => (
                <motion.li
                  key={service.name}
                  variants={listItemVariants}
                  className={`p-4 cursor-pointer ${
                    selectedService === service.name
                      ? "bg-[#33315B] text-white font-bold"
                      : "text-gray-800"
                  } hover:bg-[#33315B] hover:text-white`}
                  onClick={() => {
                    setSelectedService(service.name);
                    navigate(service.path);
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span>{service.name}</span>
                    <span>
                      <ChevronsRight className="w-5 h-5" />
                    </span>
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Image with Transition */}
          <motion.img
            variants={imageVariants}
            src="/assets/Services/DigitalCall.jpg"
            alt="Image for left"
            className="h-[200px] my-7"
          />

          {/* Appointment Form with Staggered Transition */}
          <motion.div
            variants={formVariants}
            className="bg-gray-100 w-full max-w-[1100px] p-6 mb-10"
          >
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Book an Appointment
            </h2>
            <div className="border mb-10"></div>
            <form className="grid grid-cols-1 sm:grid-cols-1 gap-4">
              <div className="col-span-1">
                <input
                  id="Name"
                  type="text"
                  placeholder="Name"
                  className="w-full bg-white text-gray-700 h-[50px] px-4"
                />
              </div>
              <div className="col-span-1">
                <input
                  id="Email"
                  type="email"
                  placeholder="Email"
                  className="w-full bg-white text-gray-700 h-[50px] px-4"
                />
              </div>
              <div className="col-span-1">
                <input
                  id="mobile"
                  type="number"
                  placeholder="Mobile Number"
                  className="w-full bg-white text-gray-700 h-[50px] px-4"
                />
              </div>
            </form>
            <div className="flex justify-start w-full max-w-[1100px] mt-5">
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 1.5 }}
                className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-white px-6 py-2 font-semibold h-[45px] w-[185px] flex items-center justify-start space-x-2 transition-all duration-300"
              >
                <span className="text-[12px] uppercase">Submit Now</span>
                <span className="font-extralight opacity-50">|</span>
                <ChevronsRight className="w-5 h-5 text-white" />
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Section */}
        <div className="flex-1 p-8 space-y-6 mr-16">
          {/* Service Description */}
          <motion.div
            className="bg-white p-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.6 }}
            variants={textVariants}
          >
            {/* Image with Animation */}
            <motion.img
              src="/assets/Services/LowInterest.jpg"
              alt="Loan Service"
              className="w-full h-96 object-cover"
              variants={imageVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.8 }}
            />

            {/* Heading */}
            <motion.h2
              className="text-4xl font-bold mt-4"
              variants={textVariants}
            >
              {selectedService}
            </motion.h2>

            {/* Description */}
            <motion.p className="mt-2 text-gray-600" variants={textVariants}>
              Our home loans come with competitive, low-interest rates designed
              to save you money over the life of the loan. We understand that
              affordability is key when purchasing your dream home, which is why
              we offer rates that are tailored to your financial needs. With our
              flexible interest rate options and transparent terms, you can rest
              assured you're getting the best value. Make your homeownership
              journey easier and more affordable with our low-interest rate home
              loans.
            </motion.p>

            {/* Loan Banner Section */}
            <motion.div
              className="bg-[#F9F9F9] p-4 sm:p-5 mt-10"
              variants={textVariants}
            >
              <div className="relative text-white bg-white h-auto sm:h-44 flex flex-col sm:flex-row items-center justify-center font-helvetica z-10">
                {/* Left Section (Text) */}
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
                  <h1 className="text-xl sm:text-3xl font-bold text-[#2E2C54]">
                    Get A Home Loan Quickly
                  </h1>
                </motion.div>

                {/* Right Section (Background & Button) */}
                <div className="w-full sm:w-1/2 h-full relative flex flex-col items-center sm:items-start">
                  {/* Background Image Layer */}
                  <div
                    className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
                    style={{
                      backgroundImage: 'url("/assets/HomePage/LoanBanner.jpg")',
                    }}
                  >
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-[#33315B] opacity-60"></div>
                  </div>

                  {/* Apply Button with Animation */}
                  <motion.div
                    className="absolute top-1/2 right-4 sm:right-8 transform -translate-y-1/2 z-30 flex sm:block"
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                  >
                    <button
                      onClick={() => navigate("/apply-loan")}
                      className="bg-white gap-[4px] text-[#33315B] px-4 sm:px-6 py-2 font-semibold hover:bg-[#33315B] hover:text-white h-[45px] sm:h-[55px] w-[180px] sm:w-[225px] flex items-center justify-center space-x-2"
                    >
                      <span className="text-[12px] sm:text-[14px]">
                        APPLY FOR LOAN
                      </span>
                      <span className="font-extralight opacity-50">|</span>
                      <ChevronsRight className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      {/* Calculator Section */}
      <div className="bg-white py-8 px-4 md:px-8 font-helvetica ">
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
      <Footer />
    </div>
  );
};

export default LowInterestRates;
