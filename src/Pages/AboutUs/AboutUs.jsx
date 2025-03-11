import { ChevronsRight, Search, CircleCheckBig } from "lucide-react";
import React, { useState } from "react";
import Header from "../../Components/Header";
import Footer from "../../Components/Footer";
import WhyChooseBL from "../HomePage/WhyChooseBL";
import HomeBanner from "../HomePage/HomeBanner";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import SEO from "../../Components/SEO";

const AboutUs = () => {
  const navigate = useNavigate();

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
          <h1 className="text-3xl sm:text-5xl font-bold mb-3">About Us</h1>
          <p className="text-sm sm:text-base font-semibold">
            <span className="text-gray-300">Home</span> &gt;&nbsp;
            <span className="text-[#00CDE5]">About Us</span>
          </p>
        </div>
      </div> */}

      {/* Main Content */}
      <div className="flex flex-col md:flex-row mt-16 sm:mt-32 items-center justify-between gap-8 bg-white px-6 sm:px-12 md:px-24 py-10 sm:py-14 font-helvetica">
        {/* Left Section */}
        <div className="relative flex flex-col sm:flex-row justify-center items-center w-full max-w-2xl mx-auto">
          {/* Main Image */}
          <img
            src="/assets/about us/800x1200-01.png"
            alt="Professional"
            className="h-auto sm:h-auto w-full sm:mr-24 max-w-full sm:max-w-lg object-contain"
          />

          {/* Secondary Image (Bottom Right) - Responsive Adjustments */}
          <div className="absolute bottom-5 sm:bottom-14 right-2 sm:right-10 hidden xs:block">
            <img
              src="/assets/HomePage/AboutUs2.jpg"
              alt="Calculator and Piggy Bank"
              className="border-4 sm:border-8 border-white h-[100px] sm:h-[200px] w-auto animate-slide"
            />
          </div>

          {/* Floating Image (Above Right) - Responsive Adjustments */}
          <div className="absolute bottom-28 sm:bottom-64 right-5 sm:right-20 hidden xs:block">
            <img
              src="/assets/AboutUs/AboutStand.png"
              alt="Standing Figure"
              className="h-[80px] sm:h-[150px] w-auto animate-up-down"
            />
          </div>
        </div>

        {/* Right Section */}
        <motion.div
          className="w-full md:w-1/2 px-4 sm:px-8 md:px-0"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Header */}
          <p className="text-[#363674] text-xs sm:text-sm font-semibold mb-3 tracking-wide">
            WELCOME TO BESTLOANS
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold text-gray-800 leading-snug mb-4">
            Our Home Loans Will Fill Your Dreams Come True
          </h2>

          {/* Description */}
          <p className="text-gray-600 text-[16px] sm:text-[18px] mb-6">
            At Best Loans, we're more than a financial services provider—we're
            your partner in achieving life’s most significant milestones.
            Established to make homeownership accessible to all, our mission is
            to deliver financial solutions that empower dreams.
          </p>

          <h1 className="font-bold text-2xl sm:text-4xl text-gray-800 mb-4">
            Our Vision
          </h1>
          <p className="text-gray-700 mb-6 sm:mb-8">
            To simplify the lending process and make homeownership a reality for
            every Indian.
          </p>

          <h1 className="font-bold text-2xl sm:text-4xl text-gray-800 mb-4">
            Our Mission
          </h1>
          <p className="text-gray-700 mb-6 sm:mb-8">
            To provide affordable, transparent, and efficient home loan
            solutions tailored to your needs, leveraging the latest technology
            and personalized service.
          </p>

          <h1 className="font-bold text-2xl sm:text-4xl text-gray-800 mb-4">
            What We Stand For
          </h1>

          {/* Bullet Points - Responsive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700 text-[16px] sm:text-[18px] mb-6">
            <div className="flex items-center gap-2">
              <span className="text-[#363674] flex items-center">
                <CircleCheckBig />
              </span>
              <div className="flex flex-col">
                <p className="font-bold">Customer-Centric Approach :</p>
                <p>Your needs come first.</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#363674] flex items-center">
                <CircleCheckBig />
              </span>
              <div className="flex flex-col">
                <p className="font-bold">Integrity & Transparency :</p>
                <p>Clear, honest, and upfront in all dealings.</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#363674] flex items-center">
                <CircleCheckBig />
              </span>
              <div className="flex flex-col">
                <p className="font-bold">Innovation :</p>
                <p>
                  A digital-first approach to make loans quick and hassle-free.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#363674] flex items-center">
                <CircleCheckBig />
              </span>
              <div className="flex flex-col">
                <p className="font-bold">Empowerment :</p>
                <p>Helping you build your future, one loan at a time.</p>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <button
            onClick={() => navigate("/apply-loan")}
            className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] mt-6 sm:mt-8 md:mt-16 border-transparent gap-[4px] text-[#2A2A5C] px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 font-semibold hover:from-[#C69347] hover:via-[#F4DA99] hover:to-[#BA8F40] flex items-center justify-center space-x-2 group transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <span className="text-xs sm:text-[14px] uppercase">
              Request For Loan
            </span>
            <span className="font-extralight opacity-50">|</span>
            <ChevronsRight className="w-4 h-4 md:w-5 md:h-5 text-[#2A2A5C] transition-colors duration-300" />
          </button>
        </motion.div>
      </div>

      <HomeBanner />
      <div className="mb-10"></div>
      <WhyChooseBL />
      <div className="bg-white px-6 md:px-10 py-16 font-helvetica">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {/* Left Section */}
          <div className="relative md:col-span-2">
            <motion.img
              src="/assets/about us/1200X800.png"
              alt="Team Discussion"
              className="h-[250px] md:h-[380px] object-contain w-full"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
            />
          </div>

          {/* Right Section */}
          <motion.div
            className="relative h-[250px] md:h-[380px] w-full md:w-[370px] bg-[url('/assets/AboutUs/LoanBackground.png')] bg-cover bg-center"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-[#F6F6F8] bg-opacity-30"></div>
            <div className="relative p-6 md:p-8">
              <p className="text-cyan-500 text-xs md:text-sm font-semibold mb-1 md:mb-2 tracking-wide">
                LOAN REASONS
              </p>
              <h2 className="text-2xl md:text-[45px] font-bold text-[#2B2B5E] leading-snug mb-3 md:mb-4">
                Why Choose a Home Loan?
              </h2>
            </div>
          </motion.div>
        </div>

        {/* Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-6 md:mt-8">
          {[
            {
              title: "Afford Your Dream Home",
              text: "A home loan bridges the gap between your savings and the cost of your dream house.",
            },
            {
              title: "Tax Benefits",
              text: "Save on taxes with deductions on interest and principal repayment under Sections 80C and 24(b) of the Income Tax Act.",
            },
            {
              title: "Wealth Creation",
              text: "Owning a home is an asset that appreciates in value over time.",
            },
            {
              title: "Flexible Repayment Options",
              text: "Manage your budget with EMIs tailored to your financial capacity.",
            },
            {
              title: "Low Interest Rates",
              text: "With lenders like Best Loans, financing your home is now more affordable than ever.",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 p-4 md:p-6 flex flex-col relative"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg md:text-xl font-semibold text-[#2B2B5E] mb-2 md:mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm md:text-base flex-grow">
                {item.text}
              </p>
              <div className="absolute bottom-0 left-0 right-0 h-[3px] md:h-[4px] bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347]"></div>
            </motion.div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AboutUs;
