import React, { useState } from "react";
import Footer from "../../Components/Footer";
import Header from "../../Components/Header";
import { ChevronsRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion"; // Import motion
import { useRef } from "react";
import { useInView } from "framer-motion";

const FlexibleRepaymentPlans = () => {
  const [selectedService, setSelectedService] = useState(
    "Flexible Repayment Plans"
  );
  const navigate = useNavigate(); // Initialize useNavigate hook
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { triggerOnce: true, threshold: 0.2 });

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

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15, delay: 0.3 },
    },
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
            Flexible Repayment Plans
          </h1>
          <p className="text-sm sm:text-base font-semibold">
            <span className="text-gray-300">Home</span> &gt;&nbsp;
            <span className="text-gray-300">Services</span> &gt;&nbsp;
            <span className="text-[#00CDE5]">Flexible Repayment Plans</span>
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
            variants={fadeInUp}
          >
            {/* Image with Animation */}
            <motion.img
              src="/assets/Services/InstantApproval.jpg"
              alt="Loan Service"
              className="w-full h-96 object-cover"
              variants={imageVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.8 }}
            />

            {/* Heading */}
            <motion.h2 className="text-4xl font-bold mt-4" variants={fadeInUp}>
              {selectedService}
            </motion.h2>

            {/* Description */}
            <motion.p className="mt-2 text-gray-600" variants={fadeInUp}>
              Our flexible repayment plans are designed to fit your financial
              situation, making it easier for you to manage your home loan. With
              a variety of options for repayment terms, interest rates, and
              payment frequencies, you can choose the plan that best suits your
              budget and lifestyle. Whether you prefer lower monthly payments,
              early repayment options, or a customized schedule, we offer the
              flexibility you need to stay in control of your finances. Our goal
              is to make homeownership more accessible by giving you the
              flexibility to repay on your terms.
            </motion.p>

            {/* Loan Banner Section */}
            <motion.div
              className="bg-[#F9F9F9] p-4 sm:p-5 mt-10"
              variants={fadeInUp}
            >
              <div className="relative text-white bg-white h-auto sm:h-44 flex flex-col sm:flex-row items-center justify-center font-helvetica z-10">
                {/* Left Section (Text) */}
                <motion.div
                  className="w-full sm:w-1/2 p-4 sm:p-10 bg-white z-10 text-center sm:text-left"
                  variants={fadeInUp}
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
      <Footer />
    </div>
  );
};

export default FlexibleRepaymentPlans;
