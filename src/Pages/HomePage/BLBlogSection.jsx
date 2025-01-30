import { ChevronsRight } from "lucide-react";
import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const BLBlogSection = () => {
  const navigate = useNavigate();

  return (
    <div
      className="relative bg-blue-100 py-10 bg-cover bg-center"
      style={{
        backgroundImage: "url('/assets/HomePage/BlogBG.png')",
      }}
    >
      <div className="container mx-auto flex flex-col md:flex-row items-center">
        {/* Left Section: Illustration */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src="/assets/HomePage/BLBlogImage.gif" // Replace with the actual path to the illustration
            alt="Woman Working"
            className="w-3/4 md:w-64 h-72"
          />
        </div>

        {/* Right Section: Content */}
        <motion.div
          className="md:w-1/2 mt-8 md:mt-0 md:pl-10 text-center md:text-left"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            The Best Loans Blog/News Letters
          </h2>
          <p className="text-gray-700 mb-6">
            {" "}
            Explore expert insights on home loans, mortgage tips, interest
            rates, and financial planning. Stay informed with Best Loans’
            blog—your guide to smart home financing.{" "}
          </p>

          <motion.button
            onClick={() => navigate("/blogs")}
            className="bg-white gap-[4px] text-[#33315B] px-4 sm:px-6 py-2 font-semibold hover:bg-[#33315B] hover:text-white h-[45px] sm:h-[55px] w-[180px] sm:w-[200px] flex items-center justify-center space-x-2"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
          >
            <span className="text-[14px] sm:text-[18px]">Visit Now</span>
            <ChevronsRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default BLBlogSection;
