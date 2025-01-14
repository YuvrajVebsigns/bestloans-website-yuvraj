

// import React, { useState, useEffect } from "react";
// import { MoveRight } from "lucide-react"; // ✅ Correct way to import
// import { useNavigate } from "react-router-dom";

// const Header = () => {
//   const [scrolling, setScrolling] = useState(false);
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const navigate = useNavigate();

//   // Listen to scroll events
//   useEffect(() => {
//     const handleScroll = () => {
//       if (window.scrollY > window.innerHeight * 0.3) {
//         setScrolling(true);
//       } else {
//         setScrolling(false);
//       }
//     };

//     window.addEventListener("scroll", handleScroll);

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, []);

//   // Toggle the mobile menu
//   const toggleMenu = () => {
//     setIsMenuOpen((prev) => !prev);
//   };

//   // Close the menu
//   const closeMenu = () => {
//     setIsMenuOpen(false);
//   };

//   return (
//     <div className="font-montserrat">
//       <nav
//         className={`fixed top-0 w-full z-50 flex items-center justify-between px-6 py-2 transition-all duration-300 ${
//           scrolling ? "bg-[#2E2C54] shadow-md" : "bg-transparent"
//         }`}
//       >
//         {/* Logo */}
//         <div className="flex">
//           <img
//             src="/assets/HomePage/LOGO.png" // Replace this with your logo path
//             alt="Logo"
//             className="h-[100px] mr-3"
//           />
//         </div>

//         <div className="sm:hidden text-white flex items-center gap-4">
//           {/* Hamburger Menu Button */}
//           <button
//             onClick={toggleMenu}
//             aria-label="Toggle menu"
//             className="text-2xl hover:text-gray-300 mr-[50px]"
//           >
//             ☰
//           </button>
          

          
//         </div>

//         {/* Drawer for Mobile Menu */}
//         <div
//           className={`fixed top-0 left-0 w-[250px] h-full bg-[#2E2C54] z-50 transform transition-transform duration-300 ${
//             isMenuOpen ? "translate-x-0" : "-translate-x-full"
//           }`}
//         >
//           <div className="flex justify-end p-4">
//             <button
//               onClick={closeMenu}
//               className="text-white text-2xl"
//               aria-label="Close menu"
//             >
//               &times; {/* Close icon */}
//             </button>
//           </div>
//           <div className="flex flex-col space-y-6 text-lg font-semibold text-white px-6 py-10">
//             <a href="#" className="hover:text-gray-300" onClick={closeMenu}>
//               Home
//             </a>
//             <a href="#" className="hover:text-gray-300" onClick={closeMenu}>
//               About Us
//             </a>
//             <a href="#" className="hover:text-gray-300" onClick={closeMenu}>
//               FAQ's
//             </a>
//             <a href="#" className="hover:text-gray-300" onClick={closeMenu}>
//               Contact Us
//             </a>
//             <a href="/loan-calculator" className="hover:text-gray-300" onClick={closeMenu}>
//               Calculator
//             </a>
//           </div>
//         </div>

//         {/* Navigation Links (Desktop View) */}
//         <div className="hidden sm:flex items-center space-x-7 text-lg font-semibold gap-[70px] text-white">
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
//           <a href="/loan-calculator" className="hover:text-gray-300">
//             Calculator
//           </a>

//           {/* Apply for Loan Button in Desktop View */}
//           {!isMenuOpen && (
//             <button className="bg-[#00CDE5] gap-[4px] text-white px-6 py-2 font-semibold hover:bg-[#00c3e3] h-[55px] w-[225px] flex items-center justify-center space-x-2">
//               <span className="text-[14px]">APPLY FOR LOAN</span>
//               <span className="font-extralight opacity-50">|</span>
//               <MoveRight className="w-5 h-5 text-white" />
//             </button>
//           )}
//         </div>
//       </nav>
//     </div>
//   );
// };

// export default Header;


import React, { useState, useEffect } from "react";
import { MoveRight } from "lucide-react"; // ✅ Correct way to import
import { useNavigate } from "react-router-dom";

const Header = ({ style }) => {
  const [scrolling, setScrolling] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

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

  const textColor = style?.color === "black" ? "black" : "white"; // Set the text color based on style prop

  return (
    <div className="font-montserrat">
      <nav
        className={`fixed top-0 w-full z-50 flex items-center justify-between px-6 py-2 transition-all duration-300 ${
          scrolling ? "bg-[#2E2C54] shadow-md" : "bg-transparent"
        }`}
        style={style} // Apply the style prop here
      >
        {/* Logo */}
        <div className="flex">
          <img
            src="/assets/HomePage/LOGO.png" // Replace this with your logo path
            alt="Logo"
            className="h-[100px] mr-3"
          />
        </div>

        <div className="sm:hidden flex items-center gap-4" style={{ color: textColor }}>
          {/* Hamburger Menu Button */}
          <button
            onClick={toggleMenu}
            aria-label="Toggle menu"
            className="text-2xl hover:text-[#00CDE5] mr-[50px]"
          >
            ☰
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
              &times;
            </button>
          </div>
          <div className="flex flex-col space-y-6 text-lg font-semibold px-6 py-10">
            <a
              href="/"
              className="hover:text-[#00CDE5]"
              onClick={closeMenu}
              style={{ color: "white" }}
            >
              Home
            </a>
            <a
              href="/about-us"
              className="hover:text-[#00CDE5]"
              onClick={closeMenu}
              style={{ color: "white" }}
            >
              About Us
            </a>
            <a
              href="/faqs"
              className="hover:text-[#00CDE5]"
              onClick={closeMenu}
              style={{ color: "white" }}
            >
              FAQ's
            </a>
            <a
              href="/contact-us"
              className="hover:text-[#00CDE5]"
              onClick={closeMenu}
              style={{ color: "white" }}
            >
              Contact Us
            </a>
            <a
              href="/loan-calculator"
              className="hover:text-[#00CDE5]"
              onClick={closeMenu}
              style={{ color: "white" }}
            >
              Calculator
            </a>
          </div>
        </div>

        {/* Navigation Links (Desktop View) */}
        <div
          className="hidden sm:flex items-center space-x-7 text-lg font-semibold gap-[70px]"
          style={{ color: textColor }}
        >
          <a href="/" className="hover:text-[#00CDE5]">
            Home
          </a>
          <a href="/about-us" className="hover:text-[#00CDE5]">
            About Us
          </a>
          <a href="/faqs" className="hover:text-[#00CDE5]">
            FAQ's
          </a>
          <a href="/contact-us" className="hover:text-[#00CDE5]">
            Contact Us
          </a>
          <a href="/loan-calculator" className="hover:text-[#00CDE5]">
            Calculator
          </a>

          {/* Apply for Loan Button in Desktop View */}
          {!isMenuOpen && (
            <button onClick={() => navigate('/apply-loan')} className="bg-[#00CDE5] gap-[4px] text-white px-6 py-2 font-semibold hover:bg-[#00c3e3] h-[55px] w-[225px] flex items-center justify-center space-x-2">
              <span className="text-[14px]">Know Your CIBIL</span>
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
