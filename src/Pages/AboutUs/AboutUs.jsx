import { ChevronsRight, Search, CircleCheckBig } from "lucide-react";
import React, { useState } from "react";
import Header from "../../Components/Header";
import Footer from "../../Components/Footer";
import WhyChooseBL from "../HomePage/WhyChooseBL";
import HomeBanner from "../HomePage/HomeBanner";
import { motion } from "framer-motion";

const AboutUs = () => {
  return (
    <div>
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
      <div className="flex flex-col md:flex-row mt-32 items-center justify-between gap-8 bg-white px-24 py-14 font-helvetica">
        {/* Left Section */}
        <div className="relative md:w-1/2">
          {/* Main Image */}
          <img
            src="/assets/HomePage/Explaining.jpg"
            alt="Professional"
            className=" h-[550px]"
          />

          {/* Secondary Image */}
          <div className="absolute bottom-14 right-20 translate-x-10 translate-y-10 animate-slide hidden sm:block">
            <img
              src="/assets/HomePage/AboutUs2.jpg"
              alt="Calculator and Piggy Bank"
              className="border-8 border-white h-[200px]"
            />
          </div>

          <style jsx>{`
            @keyframes slide {
              0% {
                transform: translateX(0);
              }
              50% {
                transform: translateX(10px);
              }
              100% {
                transform: translateX(0);
              }
            }

            .animate-slide {
              animation: slide 2s ease-in-out infinite;
            }
          `}</style>

          <div className="absolute bottom-64 right-32 animate-up-down hidden sm:block">
            <img
              src="/assets/AboutUs/AboutStand.png"
              alt="Calculator and Piggy Bank"
              className=""
            />
          </div>

          <style jsx>{`
            @keyframes up-down {
              0% {
                transform: translateY(0); /* Starting position */
              }
              50% {
                transform: translateY(-10px); /* Move up 20px */
              }
              100% {
                transform: translateY(0); /* Back to starting position */
              }
            }

            .animate-up-down {
              animation: up-down 2s ease-in-out infinite; /* 2s cycle, infinite loop */
            }
          `}</style>
        </div>

        {/* Right Section */}
        <motion.div
          className="md:w-1/2"
          initial={{ opacity: 0, y: 20 }} // Start with opacity 0 and position 20px below
          animate={{ opacity: 1, y: 0 }} // Animate to full opacity and position at 0 (original position)
          transition={{ duration: 0.8, ease: "easeOut" }} // Duration and easing for smooth transition
        >
          {/* Header */}
          <p className="text-[#363674] text-sm font-semibold mb-3 tracking-wide">
            WELCOME TO BESTLOANS
          </p>
          <h2 className="text-4xl font-bold text-gray-800 leading-snug mb-4">
            Our Loans Will Fill Your Dreams Come True
          </h2>

          {/* Description */}
          <p className="text-gray-600 text-base mb-6">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco.
          </p>

          {/* Bullet Points */}
          <div className="grid grid-cols-2 gap-4 text-gray-700 text-base mb-6">
            <div className="flex items-center gap-2">
              <span className="text-[#363674]">
                <CircleCheckBig />
              </span>
              Quick Loan Process
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#363674]">
                <CircleCheckBig />
              </span>
              Small Business Loan
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#363674]">
                <CircleCheckBig />
              </span>
              Very Low Rates
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#363674]">
                <CircleCheckBig />
              </span>
              Studying Abroad Loan
            </div>
          </div>

          {/* CTA Button */}
          <button className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] mt-8 md:mt-16 border-transparent gap-[4px] text-white px-4 md:px-6 py-2 md:py-4 font-semibold hover:from-[#C69347] hover:via-[#F4DA99] hover:to-[#BA8F40] flex items-center justify-center space-x-2 group transition-all duration-300 shadow-lg hover:shadow-xl">
            <span className="text-xs md:text-[14px] uppercase">
              Request For Loan
            </span>
            <span className="font-extralight opacity-50">|</span>
            <ChevronsRight className="w-4 h-4 md:w-5 md:h-5 text-white transition-colors duration-300" />
          </button>
        </motion.div>
      </div>
      <HomeBanner />
      <div className="mb-10"></div>
      <WhyChooseBL />
      <div className="bg-white px-10 py-16 font-helvetica">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Left Section */}
          <div className="relative col-span-2">
            <motion.img
              src="/assets/HomePage/AboutUs3.jpg"
              alt="Team Discussion"
              className="h-[380px] object-cover w-full"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }} // Ensures animation runs only once
            />
          </div>

          {/* Right Section */}
          <motion.div
            className="relative h-[380px] w-[370px] bg-[url('/assets/AboutUs/LoanBackground.png')] bg-cover bg-center"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            viewport={{ once: true }}
          >
            {/* Semi-transparent overlay */}
            <div className="absolute inset-0 bg-[#F6F6F8] bg-opacity-30"></div>

            {/* Content */}
            <div className="relative p-8">
              <p className="text-cyan-500 text-sm font-semibold mb-2 tracking-wide">
                LOAN REASONS
              </p>
              <h2 className="text-[45px] font-bold text-[#2B2B5E] leading-snug mb-4">
                Popular Reasons To Loan
              </h2>
              {/* <div className="relative mt-4">
                <motion.img
                  src="/assets/AboutUs/cash.png"
                  alt="Money"
                  className="absolute h-[135px] w-[203px] top-[-17px] right-32 animate-left-right"
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  viewport={{ once: true }}
                />
              </div> */}
            </div>
          </motion.div>
        </div>

        {/* Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
          {[
            {
              title: "Home Loan Basics",
              text: "Understand the fundamentals of a home loan, including how to apply, eligibility criteria, and key factors like interest rates and repayment terms.",
            },
            {
              title: "Home Loan for Buying Property",
              text: "Secure a loan to purchase your first home or an investment property. Learn about the different home loan options and how to get the best deal.",
            },
            {
              title: "Home Loan for Home Improvement",
              text: "Finance your home improvement projects with a dedicated home loan, whether it's for renovations, repairs, or upgrading your home to increase its value.",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 p-6 flex flex-col relative"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-semibold text-[#2B2B5E] mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm flex-grow">{item.text}</p>
              <div className="absolute bottom-0 left-0 right-0 h-[4px] bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347]"></div>
              </motion.div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AboutUs;
