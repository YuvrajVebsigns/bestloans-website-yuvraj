import React from "react";

const Header = () => {
  return (
    <div className="">
      <nav className="bg-[#2E2C54] text-white flex justify-between items-center px-6  shadow-md">
        {/* Logo */}
        <div className="flex ">
          <img
            src="/src/assets/HomePage/LOGO.png" // Replace this with your logo path
            alt="Logo"
            className="h-[100px] mr-3"
          />
        </div>

        {/* Navigation Links */}
        <div className="flex space-x-6 text-lg">
          <a href="#" className="hover:text-gray-300">
            Home
          </a>
          <a href="#" className="hover:text-gray-300">
            About Us
          </a>
          <a href="#" className="hover:text-gray-300">
            FAQ's
          </a>
          
          <a href="#" className="hover:text-gray-300">
            Contact Us
          </a>
          <a href="#" className="hover:text-gray-300">
            Calculator
          </a>
        </div>

        {/* Icons and Button */}
        <div className="flex items-center space-x-4">
          <button className="hover:text-gray-300">
            <i className="fas fa-search"></i>
          </button>
          <button className="hover:text-gray-300">
            <i className="fas fa-shopping-cart"></i>
          </button>
          <button className="bg-[#00D8FF] text-[#2E2C54] px-6 py-2 rounded-lg font-semibold hover:bg-[#00c3e3]">
            APPLY FOR LOAN →
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Header;
