// import React from "react";
// import { MoveRight } from "lucide-react"; // ✅ Correct way to import

// const Header = () => {
//   return (
//     <div className="font-montserrat">
//       <nav className="bg-[#2E2C54] text-white flex justify-between items-center px-6  shadow-md">
//         {/* Logo */}
//         <div className="flex ">
//           <img
//             src="/src/assets/HomePage/LOGO.png" // Replace this with your logo path
//             alt="Logo"
//             className="h-[100px] mr-3"
//           />
//         </div>

//         {/* Navigation Links */}
//         <div className="flex space-x-6 text-lg font-semibold gap-[50px]">
//           <a href="#" className="hover:text-gray-300">
//             Home
//           </a>
//           <a href="#" className="hover:text-gray-300">
//             About Us
//           </a>
//           <a href="#" className="hover:text-gray-300">
//             FAQ's
//           </a>

//           <a href="#" className="hover:text-gray-300">
//             Contact Us
//           </a>
//           <a href="#" className="hover:text-gray-300">
//             Calculator
//           </a>
//         </div>

//         {/* Icons and Button */}
//         <div className="flex items-center space-x-10">
//           <button className="hover:text-gray-300">
//             <i className="fas fa-search"></i>
//           </button>
//           <button className="hover:text-gray-300">
//             <i className="fas fa-shopping-cart"></i>
//           </button>
//           <button className="bg-[#00CDE5] gap-[4px] text-white px-6 py-2 font-semibold hover:bg-[#00c3e3] h-[55px] w-[225px] flex items-center justify-center space-x-2">
//             <span className="text-[14px]">APPLY FOR LOAN</span>
//             <span className="font-extralight opacity-50">|</span>
//             <MoveRight className="w-5 h-5 text-white" />
//           </button>
//         </div>
//       </nav>
//     </div>
//   );
// };

// export default Header;

import React, { useState, useEffect } from "react";
import { MoveRight } from "lucide-react"; // ✅ Correct way to import

const Header = () => {
  const [scrolling, setScrolling] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Listen to scroll events
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > window.innerHeight * 0.3) {
        setScrolling(true);
      } else {
        setScrolling(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Toggle the mobile menu
  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  // Close the menu
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <div className="font-montserrat">
      <nav
        className={`fixed top-0 w-full z-50 flex items-center justify-between px-6 py-2 transition-all duration-300 ${
          scrolling ? "bg-[#2E2C54] shadow-md" : "bg-transparent"
        }`}
      >
        {/* Logo */}
        <div className="flex">
          <img
            src="/assets/HomePage/LOGO.png" // Replace this with your logo path
            alt="Logo"
            className="h-[100px] mr-3"
          />
        </div>

        <div className="sm:hidden text-white flex items-center gap-4">
          {/* Hamburger Menu Button */}
          <button
            onClick={toggleMenu}
            aria-label="Toggle menu"
            className="text-2xl hover:text-gray-300"
          >
            ☰
          </button>

          {/* Vertical Separator */}
          <div className="h-6 w-[1px] bg-white"></div>

          {/* Search Icon Button */}
          <button className="text-2xl hover:text-gray-300" aria-label="Search">
            <i className="fas fa-search"></i>
          </button>

          {/* Shopping Cart Icon Button */}
          <button
            className="text-2xl hover:text-gray-300"
            aria-label="Shopping Cart"
          >
            <i className="fas fa-shopping-cart"></i>
          </button>
        </div>

        {/* Drawer for Mobile Menu */}
        <div
          className={`fixed top-0 left-0 w-[250px] h-full bg-[#2E2C54] z-50 transform transition-transform duration-300 ${
            isMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex justify-end p-4">
            <button
              onClick={closeMenu}
              className="text-white text-2xl"
              aria-label="Close menu"
            >
              &times; {/* Close icon */}
            </button>
          </div>
          <div className="flex flex-col space-y-6 text-lg font-semibold text-white px-6 py-10">
            <a href="#" className="hover:text-gray-300" onClick={closeMenu}>
              Home
            </a>
            <a href="#" className="hover:text-gray-300" onClick={closeMenu}>
              About Us
            </a>
            <a href="#" className="hover:text-gray-300" onClick={closeMenu}>
              FAQ's
            </a>
            <a href="#" className="hover:text-gray-300" onClick={closeMenu}>
              Contact Us
            </a>
            <a href="#" className="hover:text-gray-300" onClick={closeMenu}>
              Calculator
            </a>
          </div>
        </div>

        {/* Navigation Links (Desktop View) */}
        <div className="hidden sm:flex items-center space-x-6 text-lg font-semibold gap-[50px] text-white">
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

          {/* Icons and Button (Always Visible) */}
          <div className="flex items-center space-x-10 text-white">
            <button className="hover:text-gray-300">
              <i className="fas fa-search"></i>
            </button>
            <button className="hover:text-gray-300">
              <i className="fas fa-shopping-cart"></i>
            </button>
          </div>
          {/* Apply for Loan Button in Desktop View */}
          {!isMenuOpen && (
            <button className="bg-[#00CDE5] gap-[4px] text-white px-6 py-2 font-semibold hover:bg-[#00c3e3] h-[55px] w-[225px] flex items-center justify-center space-x-2">
              <span className="text-[14px]">APPLY FOR LOAN</span>
              <span className="font-extralight opacity-50">|</span>
              <MoveRight className="w-5 h-5 text-white" />
            </button>
          )}
        </div>
      </nav>
    </div>
  );
};

export default Header;
