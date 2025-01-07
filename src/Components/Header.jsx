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

  return (
    <div className="font-montserrat">
      <nav
        className={`flex justify-between items-center px-6 transition-all duration-300 ${
          scrolling ? "bg-[#2E2C54]" : "bg-transparent"
        }`}
      >
        {/* Logo */}
        <div className="flex">
          <img
            src="/src/assets/HomePage/LOGO.png" // Replace this with your logo path
            alt="Logo"
            className="h-[100px] mr-3"
          />
        </div>

        {/* Navigation Links */}
        <div className="flex space-x-6 text-lg font-semibold gap-[50px] text-white">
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
        <div className="flex items-center space-x-10 text-white">
          <button className="hover:text-gray-300">
            <i className="fas fa-search"></i>
          </button>
          <button className="hover:text-gray-300">
            <i className="fas fa-shopping-cart"></i>
          </button>
          <button className="bg-[#00CDE5] gap-[4px] text-white px-6 py-2 font-semibold hover:bg-[#00c3e3] h-[55px] w-[225px] flex items-center justify-center space-x-2">
            <span className="text-[14px]">APPLY FOR LOAN</span>
            <span className="font-extralight opacity-50">|</span>
            <MoveRight className="w-5 h-5 text-white" />
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Header;
