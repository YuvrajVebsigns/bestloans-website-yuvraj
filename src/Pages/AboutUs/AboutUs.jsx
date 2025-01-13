import { ChevronsRight, Search, CircleCheckBig } from "lucide-react";
import React, { useState } from "react";
import Header from "../../Components/Header";
import Footer from "../../Components/Footer";
import WhyChooseBL from "../HomePage/WhyChooseBL";
import HomeBanner from "../HomePage/HomeBanner";

const AboutUs = () => {
  return (
    <div>
      <Header style={{ backgroundColor: "#ffffff", color: "black" }} />

      {/* Hero Section */}
      <div
        className="relative font-montserrat bg-cover bg-center bg-no-repeat h-[200px] sm:h-[312px] mt-24 flex items-center justify-center"
        style={{
          backgroundImage: `url('/assets/Calculator/CalculatorHeader.jpg')`,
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
      </div>

      {/* Main Content */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-white px-24 py-14 font-montserrat">
        {/* Left Section */}
        <div className="relative md:w-1/2">
          {/* Main Image */}
          <img
            src="/assets/AboutUs/AboutUs.jpg"
            alt="Professional"
            className=""
          />

          {/* Secondary Image */}
          <div className="absolute bottom-14 right-20 translate-x-10 translate-y-10 animate-slide">
            <img
              src="/assets/AboutUs/PiggyImage.png"
              alt="Calculator and Piggy Bank"
              className="border-8 border-white"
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

          <div className="absolute bottom-64 right-32 animate-up-down">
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
        <div className="md:w-1/2">
          {/* Header */}
          <p className="text-[#00CDE5] text-sm font-semibold mb-3 tracking-wide">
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
              <span className="text-[#00CDE5]">
                <CircleCheckBig />
              </span>
              Quick Loan Process
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#00CDE5]">
                <CircleCheckBig />
              </span>
              Small Business Loan
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#00CDE5]">
                <CircleCheckBig />
              </span>
              Very Low Rates
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#00CDE5]">
                <CircleCheckBig />
              </span>
              Studying Abroad Loan
            </div>
          </div>

          {/* CTA Button */}
          <button className="bg-white mt-8 md:mt-16 border-[#00CDE5] border gap-[4px] text-[#00CDE5] px-4 md:px-6 py-2 md:py-4 font-semibold hover:bg-[#00c3e3] hover:text-white flex items-center justify-center space-x-2 group">
            <span className="text-xs md:text-[14px] uppercase group-hover:text-white">
              Request For Loan
            </span>
            <span className="font-extralight opacity-50 group-hover:text-white">
              |
            </span>
            <ChevronsRight className="w-4 h-4 md:w-5 md:h-5 text-[#00CDE5] group-hover:text-white transition-colors duration-300" />
          </button>
        </div>
      </div>
      <HomeBanner />
      <div className="mb-10"></div>
      <WhyChooseBL />
      <div className="bg-white px-10 py-16 font-montserrat">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Left Section */}
          <div className="relative col-span-2">
            <img
              src="/assets/AboutUs/Loan.jpg"
              alt="Team Discussion"
              className="h-[380px] object-cover w-full"
            />
          </div>

          {/* Right Section */}
          <div className="relative h-[380px] w-[370px] bg-[url('/assets/AboutUs/LoanBackground.png')] bg-cover bg-center">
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
              <div className="relative mt-4">
                <img
                  src="/assets/AboutUs/cash.png"
                  alt="Money"
                  className="absolute h-[135px] w-[203px] top-[-17px] right-32 animate-left-right"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
          {/* Card 1: Home Loan Basics */}
          <div className="bg-gray-50 p-6  flex flex-col relative">
            <h3 className="text-xl font-semibold text-[#2B2B5E] mb-3">
              Home Loan Basics
            </h3>
            <p className="text-gray-600 text-sm flex-grow">
              Understand the fundamentals of a home loan, including how to
              apply, eligibility criteria, and key factors like interest rates
              and repayment terms.
            </p>
            <div className="absolute bottom-0 left-0 right-0 border-b-4 border-cyan-500"></div>
          </div>

          {/* Card 2: Home Loan for Buying Property */}
          <div className="bg-gray-50 p-6  flex flex-col relative">
            <h3 className="text-xl font-semibold text-[#2B2B5E] mb-3">
              Home Loan for Buying Property
            </h3>
            <p className="text-gray-600 text-sm flex-grow">
              Secure a loan to purchase your first home or an investment
              property. Learn about the different home loan options and how to
              get the best deal.
            </p>
            <div className="absolute bottom-0 left-0 right-0 border-b-4 border-cyan-500"></div>
          </div>

          {/* Card 3: Home Loan for Home Improvement */}
          <div className="bg-gray-50 p-6  flex flex-col relative">
            <h3 className="text-xl font-semibold text-[#2B2B5E] mb-3">
              Home Loan for Home Improvement
            </h3>
            <p className="text-gray-600 text-sm flex-grow">
              Finance your home improvement projects with a dedicated home loan,
              whether it's for renovations, repairs, or upgrading your home to
              increase its value.
            </p>
            <div className="absolute bottom-0 left-0 right-0 border-b-4 border-cyan-500"></div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AboutUs;
