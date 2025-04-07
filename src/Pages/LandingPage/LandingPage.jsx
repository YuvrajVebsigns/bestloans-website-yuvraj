import React from "react";
import { motion } from "framer-motion";
import { useRef } from "react";
import Header from "../../Components/Header";
import Footer from "../../Components/Footer";
import WhyChooseBL from "../HomePage/WhyChooseBL";

const LandingPage = () => {
  const getStartedRef = useRef(null);

  const handleScroll = () => {
    getStartedRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div className="font-helvetica">
      <Header />

      <div className="flex flex-col-reverse md:flex-row-reverse items-center gap-12 mt-16 md:mt-32 justify-between px-4 sm:px-6 md:px-8 py-8 sm:py-10 md:py-12 max-w-7xl mx-auto">
        {/* Left Section - Text */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:w-1/2 text-center md:text-left px-2 sm:px-4 mt-6 md:mt-0"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
            Turn Your Dream Home Into Reality with{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B8892B] to-[#E4C580]">
              Best Loans
            </span>
            .
          </h1>
          <p className="text-gray-600 mb-6 text-base sm:text-lg leading-relaxed">
            Affordable, Transparent & Hassle-Free Home Loans Tailored Just for
            You.
          </p>
          <motion.button
            whileHover={{ scale: 1.07 }}
            transition={{ duration: 0.3 }}
            onClick={handleScroll}
            className="bg-gradient-to-r from-[#B8892B] via-[#E4C580] to-[#C69347] text-[#33315B] px-5 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Get a Free Quote
          </motion.button>
        </motion.div>

        {/* Right Section - Image */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="md:w-1/2 flex justify-center px-2 sm:px-4"
        >
          <img
            src="/assets/LandingPage/LPHero.jpg"
            alt="Loan Promotion"
            className="max-w-full h-auto sm:max-w-[80%] md:max-w-full rounded-2xl shadow-lg"
          />
        </motion.div>
      </div>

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
                Benefits of Taking a Home Loan?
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
      <div
        ref={getStartedRef}
        className="flex flex-col md:flex-row items-center justify-between px-6 sm:px-12 md:px-24 py-8 sm:py-10 md:py-12 h-auto mx-auto bg-gradient-to-r from-gray-100 to-white"
      >
        {/* Left Section - Text and Image */}
        <div className="md:w-1/2 text-center md:text-left">
          <img
            src="/assets/LandingPage/FormImage.svg"
            alt="About Us Illustration"
            className="max-w-full h-auto mx-auto md:mx-0"
          />
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4 mt-3 sm:mt-4">
            Get Started With Your Home Loan
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mb-5 sm:mb-6">
            Unlock your dream home with Best Loans, your trusted home loan
            partner. Get quick approvals, competitive interest rates, and
            flexible repayment options tailored to your needs. Whether you're
            buying your first home or upgrading to a better one, we make the
            journey seamless and stress-free.
          </p>
        </div>

        {/* Right Section - Contact Form */}
        <div className="md:w-1/2 flex justify-center mt-6 sm:mt-8 md:mt-0 w-full">
          <div className="bg-white shadow-lg rounded-lg p-5 sm:p-6 w-full max-w-xs sm:max-w-md md:max-w-lg">
            <form className="space-y-3 sm:space-y-4">
              <div>
                <label className="block text-gray-700 mb-1">Your Name</label>
                <input
                  type="text"
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-300 text-sm sm:text-base"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-1">Phone number</label>
                <input
                  type="tel"
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-300 text-sm sm:text-base"
                  placeholder="Enter your phone number"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-1">
                  Email address
                </label>
                <input
                  type="email"
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-300 text-sm sm:text-base"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-1">PAN Card No.</label>
                <input
                  type="text"
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-300 text-sm sm:text-base"
                  placeholder="Enter your PAN Card No."
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-1">
                  Loan Amount Requirement
                </label>
                <select className="w-full p-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-300 text-sm sm:text-base">
                  <option value="5-10">₹5 Lakhs - ₹10 Lakhs</option>
                  {Array.from({ length: 8 }, (_, i) => 10 + i * 10).map(
                    (amount) => (
                      <option key={amount} value={`${amount}-${amount + 10}`}>
                        ₹{amount} Lakhs - ₹{amount + 10} Lakhs
                      </option>
                    )
                  )}
                  <option value="90-100">₹90 Lakhs - ₹1 Crore</option>
                </select>
              </div>

              <button
                type="submit"
                className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] 
             text-[#33315B] px-4 sm:px-6 py-2 sm:py-3 
             rounded font-semibold text-base sm:text-lg 
             hover:bg-gradient-to-r hover:from-[#C69347] 
             hover:via-[#F4DA99] hover:to-[#BA8F40] 
             transition-all duration-300 "
              >
                Apply Now
              </button>
            </form>
          </div>
        </div>
      </div>
      <div className="bg-[#33315B] text-white py-12 text-center">
        <h2 className="text-4xl font-bold mb-4">
          Ready to Buy Your Dream Home?
        </h2>
        <p className="text-lg mb-6">
          Talk to Our Loan Experts Today or Apply Online in Minutes
        </p>
        <div className="flex justify-center space-x-6">
          <button className="bg-white text-[#33315B] font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-gray-200 transition">
            Apply Now
          </button>
          <button className="bg-gradient-to-r from-[#B8892B] to-[#E4C580] text-gray-900 font-semibold px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transition">
            Call Us
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default LandingPage;
