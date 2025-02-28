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

const PersonalizedGuidance = () => {
  const [selectedService, setSelectedService] = useState(
    "Personalized Guidance"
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
            Personalized Guidance
          </h1>
          <p className="text-sm sm:text-base font-semibold">
            <span className="text-gray-300">Home</span> &gt;&nbsp;
            <span className="text-gray-300">Services</span> &gt;&nbsp;
            <span className="text-[#00CDE5]">Personalized Guidance</span>
          </p>
        </div>
      </div> */}

      {/* Main Section */}
      <div className="flex flex-col sm:flex-row bg-white min-h-screen mt-20 sm:mt-32 font-helvetica">
        {/* Left Section */}
        <motion.div
          ref={sectionRef}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="p-4 sm:p-8 sm:ml-16 w-full sm:w-auto"
        >
          {/* Sidebar Services List */}
          <motion.div
            variants={listVariants}
            className="w-full sm:w-[300px] bg-gray-100"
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
            className="h-[120px] xs:h-[140px] sm:h-[200px] w-full object-cover my-3 sm:my-7 rounded-md"
          />

          {/* Appointment Form */}
          <motion.div
            variants={formVariants}
            className="bg-gray-100 w-full max-w-full sm:max-w-[1100px] p-4 sm:p-6 mb-10"
          >
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 text-center sm:text-left">
              Book an Appointment
            </h2>
            <div className="border mb-6 sm:mb-10"></div>

            <form className="grid grid-cols-1 gap-4">
              <div className="col-span-1">
                <input
                  id="Name"
                  type="text"
                  placeholder="Name"
                  className="w-full bg-white text-gray-700 text-sm sm:text-base h-[45px] sm:h-[50px] px-3 sm:px-4 rounded-md"
                />
              </div>
              <div className="col-span-1">
                <input
                  id="Email"
                  type="email"
                  placeholder="Email"
                  className="w-full bg-white text-gray-700 text-sm sm:text-base h-[45px] sm:h-[50px] px-3 sm:px-4 rounded-md"
                />
              </div>
              <div className="col-span-1">
                <input
                  id="mobile"
                  type="number"
                  placeholder="Mobile Number"
                  className="w-full bg-white text-gray-700 text-sm sm:text-base h-[45px] sm:h-[50px] px-3 sm:px-4 rounded-md"
                />
              </div>
            </form>

            <div className="flex justify-center sm:justify-start w-full mt-4 sm:mt-5">
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 1.5 }}
                className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-white px-4 sm:px-6 py-2 font-semibold h-[40px] sm:h-[45px] w-[160px] sm:w-[185px] flex items-center justify-center space-x-2 transition-all duration-300 rounded-md"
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
        <div className="flex-1 p-4 sm:p-8 space-y-6 sm:mr-16 w-full">
          <motion.div
            className="bg-white p-4 sm:p-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.6 }}
            variants={fadeInUp}
          >
            <motion.img
              src="/assets/Services/Personalized.jpg"
              alt="Loan Service"
              className="w-full h-48 sm:h-96 object-cover"
              variants={imageVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.8 }}
            />

            <motion.h2
              className="text-2xl sm:text-4xl font-bold mt-2 sm:mt-4"
              variants={fadeInUp}
            >
              {selectedService}
            </motion.h2>

            <motion.p
              className="mt-2 sm:mt-4 text-gray-600 text-sm sm:text-base"
              variants={fadeInUp}
            >
              Navigating the home loan process can be complex, but with our
              personalized guidance, you’re never alone. Our expert advisors are
              here to help you every step of the way, offering tailored advice
              based on your unique financial situation. Whether it’s choosing
              the right loan product, understanding the fine print, or
              addressing any concerns, our team is committed to making the
              process easy and clear. With our personalized support, you can
              make informed decisions and confidently move forward with your
              home loan journey.
            </motion.p>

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

export default PersonalizedGuidance;
