// import React, { useState, useEffect } from "react";
// import { MoveRight } from "lucide-react"; // ✅ Correct way to import
// import { useNavigate } from "react-router-dom";

// const Header = ({ style }) => {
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

//   const textColor = style?.color === "black" ? "black" : "white"; // Set the text color based on style prop

//   return (
//     <div className="font-montserrat">
//       <nav
//         className={`fixed top-0 w-full z-50 flex items-center justify-between px-6 py-2 transition-all duration-300 ${
//           scrolling ? "bg-[#2E2C54] shadow-md" : "bg-transparent"
//         }`}
//         style={style} // Apply the style prop here
//       >
//         {/* Logo */}
//         <div className="flex">
//           <img
//             src="/assets/HomePage/LOGO.png" // Replace this with your logo path
//             alt="Logo"
//             className="h-[100px] mr-3"
//           />
//         </div>

//         <div
//           className="sm:hidden flex items-center gap-4"
//           style={{ color: textColor }}
//         >
//           {/* Search Button */}
//           <button aria-label="Search" className="text-xl hover:text-[#00CDE5]">
//             <i className="fa fa-search" aria-hidden="true"></i>
//           </button>

//           {/* Hamburger Menu Button */}
//           <button
//             onClick={toggleMenu}
//             aria-label="Toggle menu"
//             className="text-2xl hover:text-[#00CDE5] mr-[50px]"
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
//               &times;
//             </button>
//           </div>
//           <div className="flex flex-col space-y-6 text-lg font-semibold px-6 py-10">
//             <a
//               href="/"
//               className="hover:text-[#00CDE5]"
//               onClick={closeMenu}
//               style={{ color: "white" }}
//             >
//               Home
//             </a>
//             <a
//               href="/about-us"
//               className="hover:text-[#00CDE5]"
//               onClick={closeMenu}
//               style={{ color: "white" }}
//             >
//               About Us
//             </a>
//             <a
//               href="/faqs"
//               className="hover:text-[#00CDE5]"
//               onClick={closeMenu}
//               style={{ color: "white" }}
//             >
//               FAQ's
//             </a>
//             <a
//               href="/contact-us"
//               className="hover:text-[#00CDE5]"
//               onClick={closeMenu}
//               style={{ color: "white" }}
//             >
//               Contact Us
//             </a>
//             <a
//               href="/loan-calculator"
//               className="hover:text-[#00CDE5]"
//               onClick={closeMenu}
//               style={{ color: "white" }}
//             >
//               Calculator
//             </a>
//           </div>
//         </div>

//         {/* Navigation Links (Desktop View) */}
//         <div
//           className="hidden sm:flex items-center space-x-4 text-lg font-semibold gap-[70px]"
//           style={{ color: textColor }}
//         >
//           <a href="/" className="hover:text-[#00CDE5]">
//             Home
//           </a>
//           <a href="/about-us" className="hover:text-[#00CDE5]">
//             About Us
//           </a>
//           <a href="/faqs" className="hover:text-[#00CDE5]">
//             FAQ's
//           </a>
//           <a href="/contact-us" className="hover:text-[#00CDE5]">
//             Contact Us
//           </a>
//           <a href="/loan-calculator" className="hover:text-[#00CDE5]">
//             Calculator
//           </a>

//           {/* Search Button */}
//           <button
//             aria-label="Search"
//             className="text-xl hover:text-[#00CDE5] flex items-center justify-center relative left-5"
//           >
//             <i className="fa fa-search" aria-hidden="true"></i>
//           </button>

//           {/* Apply for Loan Button in Desktop View */}
//           {!isMenuOpen && (
//             <button
//               onClick={() => navigate("/apply-loan")}
//               className="bg-[#00CDE5] gap-[4px] text-white px-6 py-2 font-semibold hover:bg-[#00c3e3] h-[55px] w-[225px] flex items-center justify-center space-x-2"
//             >
//               <span className="text-[14px]">Know Your CIBIL</span>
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
  const [isSearchOpen, setIsSearchOpen] = useState(false);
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

  // Toggle search popup
  const toggleSearch = () => {
    setIsSearchOpen((prev) => !prev);
  };

  // Close search popup when clicking outside
  const handleOutsideClick = (event) => {
    if (event.target.id === "search-overlay") {
      setIsSearchOpen(false);
    }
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

        <div
          className="sm:hidden flex items-center gap-4"
          style={{ color: textColor }}
        >
          {/* Search Button */}
          <button
            aria-label="Search"
            className="text-xl hover:text-[#00CDE5]"
            onClick={toggleSearch}
          >
            <i className="fa fa-search" aria-hidden="true"></i>
          </button>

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
            <a href="/" className="hover:text-[#00CDE5]" onClick={closeMenu}>
              Home
            </a>
            <a
              href="/about-us"
              className="hover:text-[#00CDE5]"
              onClick={closeMenu}
            >
              About Us
            </a>
            <a
              href="/faqs"
              className="hover:text-[#00CDE5]"
              onClick={closeMenu}
            >
              FAQ's
            </a>
            <a
              href="/contact-us"
              className="hover:text-[#00CDE5]"
              onClick={closeMenu}
            >
              Contact Us
            </a>
            <a
              href="/loan-calculator"
              className="hover:text-[#00CDE5]"
              onClick={closeMenu}
            >
              Calculator
            </a>
          </div>
        </div>

        {/* Navigation Links (Desktop View) */}
        <div
          className="hidden sm:flex items-center space-x-4 text-lg font-semibold gap-[70px]"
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

          {/* Search Button */}
          <button
            aria-label="Search"
            className="text-xl hover:text-[#00CDE5] flex items-center justify-center relative left-5"
            onClick={toggleSearch}
          >
            <i className="fa fa-search" aria-hidden="true"></i>
          </button>

          {/* Apply for Loan Button in Desktop View */}
          {!isMenuOpen && (
            <button
              onClick={() => navigate("/apply-loan")}
              className="bg-[#00CDE5] gap-[4px] text-white px-6 py-2 font-semibold hover:bg-[#00c3e3] h-[55px] w-[225px] flex items-center justify-center space-x-2"
            >
              <span className="text-[14px]">Know Your CIBIL</span>
              <span className="font-extralight opacity-50">|</span>
              <MoveRight className="w-5 h-5 text-white" />
            </button>
          )}
        </div>
      </nav>

      {/* Search Popup */}
      {isSearchOpen && (
        <div
          id="search-overlay"
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center transition-opacity duration-500 ease-out"
          onClick={handleOutsideClick}
          style={{
            zIndex: 9999,
            opacity: isSearchOpen ? 1 : 0, // Fade in the overlay
          }}
        >
          <div
            className="bg-white p-6 rounded-lg shadow-lg w-auto sm:w-[400px] md:w-[500px] lg:w-[600px] relative transform transition-transform duration-300 ease-in-out scale-100"
            style={{
              zIndex: 10000,
              transform: isSearchOpen ? "scale(1)" : "scale(0.9)", // Add scale animation to popup
              opacity: isSearchOpen ? 1 : 0, // Fade in the popup
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsSearchOpen(false)}
              className="absolute top-2 right-3 text-gray-700 text-2xl"
              aria-label="Close search"
            >
              &times;
            </button>

            {/* Search Input */}
            <div
              className="flex items-center border border-gray-300 rounded-md overflow-hidden transition-all duration-300 ease-in-out"
              style={{
                transform: isSearchOpen ? "scale(1)" : "scale(0.95)", // Animate the input field
              }}
            >
              <input
                type="text"
                className="w-full p-3 outline-none text-sm sm:text-base"
                placeholder="Search..."
                style={{
                  opacity: isSearchOpen ? 1 : 0, // Fade in the input field
                  transform: isSearchOpen ? "scale(1)" : "scale(0.95)", // Slightly scale up the input field
                }}
              />
              <button className="bg-[#00CDE5] text-white px-4 py-3 text-sm sm:text-base">
                <i className="fa fa-search"></i>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;
