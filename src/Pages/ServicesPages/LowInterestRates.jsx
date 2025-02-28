import React, { useState } from "react";
import Footer from "../../Components/Footer";
import Header from "../../Components/Header";
import { ChevronsRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion"; // Import motion
import { useRef } from "react";
import { useInView } from "framer-motion";
import ApplyLoanBanner from "../../Components/ApplyLoanBanner";
import SEO from "../../Components/SEO";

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
      {/* ✅ Add SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />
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
      <div className="flex flex-col lg:flex-row mt-20 lg:mt-32 bg-white min-h-screen font-helvetica">
        {/* Left Section */}
        <motion.div
          ref={sectionRef}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="p-4 sm:p-6 lg:p-8 lg:ml-16"
        >
          {/* Sidebar Services List */}
          <motion.div
            variants={listVariants}
            className="w-full lg:w-[300px] bg-gray-100"
          >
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
            className="h-[120px] sm:h-[150px] lg:h-[200px] my-4 sm:my-6 lg:my-7 w-full object-cover rounded-md"
          />

          {/* Appointment Form with Staggered Transition */}
          <motion.div
            variants={formVariants}
            className="bg-gray-100 w-full max-w-full lg:max-w-[1100px] p-4 sm:p-6 lg:p-6 mb-10"
          >
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
              Book an Appointment
            </h2>
            <div className="border mb-6 sm:mb-8 lg:mb-10"></div>
            <form className="grid grid-cols-1 gap-4">
              <div className="col-span-1">
                <input
                  id="Name"
                  type="text"
                  placeholder="Name"
                  className="w-full bg-white text-gray-700 h-[45px] sm:h-[50px] px-4"
                />
              </div>
              <div className="col-span-1">
                <input
                  id="Email"
                  type="email"
                  placeholder="Email"
                  className="w-full bg-white text-gray-700 h-[45px] sm:h-[50px] px-4"
                />
              </div>
              <div className="col-span-1">
                <input
                  id="mobile"
                  type="number"
                  placeholder="Mobile Number"
                  className="w-full bg-white text-gray-700 h-[45px] sm:h-[50px] px-4"
                />
              </div>
            </form>
            <div className="flex justify-start w-full mt-4 sm:mt-5">
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 1.5 }}
                className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-white px-4 sm:px-6 py-2 font-semibold h-[40px] sm:h-[45px] w-[150px] sm:w-[185px] flex items-center justify-center space-x-2 transition-all duration-300"
              >
                <span className="text-[11px] sm:text-[12px] uppercase">
                  Submit Now
                </span>
                <span className="font-extralight opacity-50">|</span>
                <ChevronsRight className="w-4 sm:w-5 h-4 sm:h-5 text-white" />
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Section */}
        <div className="flex-1 p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6 lg:mr-16">
          {/* Service Description */}
          <motion.div
            className="bg-white p-4 sm:p-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.6 }}
            variants={textVariants}
          >
            {/* Image with Animation */}
            <motion.img
              src="/assets/Services/LowInterest.jpg"
              alt="Loan Service"
              className="w-full h-[180px] sm:h-[250px] lg:h-96 object-cover rounded-md"
              variants={imageVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.8 }}
            />

            {/* Heading */}
            <motion.h2
              className="text-2xl sm:text-3xl lg:text-4xl font-bold mt-4"
              variants={textVariants}
            >
              {selectedService}
            </motion.h2>

            {/* Description */}
            <motion.p
              className="mt-2 text-gray-600 text-sm sm:text-base lg:text-lg"
              variants={textVariants}
            >
              Our home loans come with competitive, low-interest rates designed
              to save you money over the life of the loan. We understand that
              affordability is key when purchasing your dream home, which is why
              we offer rates that are tailored to your financial needs. With our
              flexible interest rate options and transparent terms, you can rest
              assured you're getting the best value. Make your homeownership
              journey easier and more affordable with our low-interest rate home
              loans.
            </motion.p>
            {/* Card Section */}
            <div className="mt-6 sm:mt-10">
              <ApplyLoanBanner />
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default LowInterestRates;
