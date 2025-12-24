import {
  Facebook,
  Instagram,
  Linkedin,
  MapPin,
  Search,
  Youtube,
} from "lucide-react";
import React, { useState } from "react";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import CallIcon from "@mui/icons-material/Call";
import EmailIcon from "@mui/icons-material/Email";
import { Link, useNavigate } from "react-router-dom";
import SEO from "./SEO";

const Header = () => {
  const navigate = useNavigate();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0); // New state for scroll progress
  const [scrolling, setScrolling] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [isDropdownOpen, setDropdownOpen] = useState(false);

  const [lastScrollY, setLastScrollY] = useState(0);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false); // Track if user scrolled down at all

  // Toggle search popup
  const toggleSearch = () => {
    setIsSearchOpen((prev) => !prev);
  };

  // Toggle drawer menu
  const toggleDrawer = () => {
    setIsDrawerOpen((prev) => !prev);
  };

  // Close search popup when clicking outside
  const handleOutsideClick = (event) => {
    if (event.target.id === "search-overlay") {
      setIsSearchOpen(false);
    }
  };

  // Check if tokens exist in localStorage
  const isLoggedIn =
    localStorage.getItem("jwt_token") &&
    localStorage.getItem("public_id") &&
    localStorage.getItem("refresh_token");

  const handleLogout = () => {
    // Remove tokens and other data from localStorage
    localStorage.removeItem("jwt_token");
    localStorage.removeItem("public_id");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("co_applicant_id");

    // Remove email and mobile from localStorage
    localStorage.removeItem("applicant_email");
    localStorage.removeItem("applicant_mobile");

    // Redirect to home or login page
    navigate("/");
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-[#33315B] text-white shadow-md font-helvetica text-[18px]">
      {/* ✅ Add SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />
      {/* Top Section */}
      <div className="flex justify-end w-full">
        <div className="bg-white text-[#33315B] py-2 mr-24 text-base px-4 w-[1024px] gap-[30px]  justify-center items-center rounded-b-lg md:flex hidden">
          <div className="flex items-center space-x-4">
            <a href="" className="flex items-center space-x-1">
              <MapPin />
              <span>Track Your Application</span>
            </a>
            <a
              href="mailto:enquiry@bestloans.co.in"
              className="flex items-center space-x-1"
            >
              <EmailIcon />
              <span>enquiry@bestloans.co.in</span>
            </a>
            <a href="tel:+918484032156" className="flex items-center space-x-1">
              <CallIcon />
              <span>+91 8484032156</span>
            </a>
            <a
              href="https://wa.me/+918484032156"
              className="flex items-center space-x-1"
            >
              <WhatsAppIcon />
              <span>+91 8484032156</span>
            </a>
          </div>
          <div className="flex items-center space-x-4">
            <a
              href="https://www.linkedin.com/company/best-loans-india/?originalSubdomain=in"
              className="text-[#33315B]"
            >
              <Linkedin />
            </a>
            {/* <a href="#" className="text-[#33315B]">
              <Youtube />
            </a> */}
            <a
              href="https://www.facebook.com/share/18mbYKfhWv/?mibextid=wwXIfr"
              className="text-[#33315B]"
            >
              <Facebook />
            </a>
            <a
              href="https://www.instagram.com/_besthomeloans_/?igsh=MTByZGlxam44YTA3bQ%3D%3D#"
              className="text-[#33315B]"
            >
              <Instagram />
            </a>
            {/* <a href="#" className="text-[#33315B]" onClick={toggleSearch}>
              <Search />
            </a> */}
          </div>
        </div>
      </div>

      {/* Navigation Section */}
      <div className="flex justify-between items-center py-4 px-4 w-full">
        <div className="flex items-center space-x-4">
          {/* Image on the left */}
          <img
            src="/assets/Loader/Loader.png"
            alt="Loan Image"
            className="w-14 h-12 sm:w-16 sm:h-14 cursor-pointer"
            onClick={() => (window.location.href = "/")}
          />

          {/* Text on the right */}
          <Link to="/" className="flex flex-col">
            <div className="text-2xl font-bold text-transparent bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] bg-clip-text">
              Best Loans
            </div>
            <p className="text-xs sm:text-sm">Ab LOAN Lena Ho Asaan!</p>
          </Link>
        </div>

        {/* Hamburger Menu for Mobile */}
        <div className="md:hidden flex items-center" onClick={toggleDrawer}>
          <button className="text-white">
            <i className="fa fa-bars text-2xl"></i>
          </button>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-6 items-center">
          <Link to="/" className="hover:text-blue-700">
            Home
          </Link>
          <Link to="/about-us" className="hover:text-blue-700">
            About Us
          </Link>
          {/* <Link to="/faqs" className="hover:text-blue-700">
        FAQ's
      </Link> */}
          <Link to="/contact-us" className="hover:text-blue-700">
            Contact Us
          </Link>
          <Link to="/loan-calculator" className="hover:text-blue-700">
            Calculator
          </Link>
          <Link to="/blogs" className="hover:text-blue-700">
            News Letters/Blogs
          </Link>

          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="hover:text-red-700 transition-all duration-300"
            >
              <Link to="/">Logout</Link>
            </button>
          ) : (
            <Link to="/login" className="hover:text-blue-700">
              Login
            </Link>
          )}

          <Link to="/know-your-cibil">
            <button className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-white px-4 py-2 rounded font-semibold hover:bg-gradient-to-r hover:from-[#C69347] hover:via-[#F4DA99] hover:to-[#BA8F40] transition-all duration-300">
              Know Your CIBIL
            </button>
          </Link>
        </nav>
      </div>

      {/* Mobile Drawer */}
      {isDrawerOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
          <div className="bg-white w-[250px] h-full p-6">
            <button
              onClick={toggleDrawer}
              className="text-2xl text-gray-700 mb-6"
            >
              &times;
            </button>
            <nav className="flex flex-col space-y-4">
              <Link to="/" className="text-[#33315B]" onClick={toggleDrawer}>
                Home
              </Link>
              <Link
                to="/about-us"
                className="text-[#33315B]"
                onClick={toggleDrawer}
              >
                About Us
              </Link>
              <Link
                to="/contact-us"
                className="text-[#33315B]"
                onClick={toggleDrawer}
              >
                Contact Us
              </Link>
              <Link
                to="/loan-calculator"
                className="text-[#33315B]"
                onClick={toggleDrawer}
              >
                Calculator
              </Link>
              <Link
                to="/blogs"
                className="text-[#33315B]"
                onClick={toggleDrawer}
              >
                News Letters/Blogs
              </Link>

              {localStorage.getItem("jwt_token") &&
              localStorage.getItem("public_id") &&
              localStorage.getItem("refresh_token") ? (
                <button
                  onClick={() => {
                    // Remove tokens and other data from localStorage
                    localStorage.removeItem("jwt_token");
                    localStorage.removeItem("public_id");
                    localStorage.removeItem("refresh_token");
                    localStorage.removeItem("co_applicant_id");

                    // Remove email and mobile from localStorage
                    localStorage.removeItem("applicant_email");
                    localStorage.removeItem("applicant_mobile");

                    toggleDrawer();
                    navigate("/"); // Redirect to home page
                  }}
                  className="text-[#33315B] text-left"
                >
                  Logout
                </button>
              ) : (
                <Link
                  to="/login"
                  className="text-[#33315B]"
                  onClick={toggleDrawer}
                >
                  Login
                </Link>
              )}

              <Link to="/know-your-cibil" onClick={toggleDrawer}>
                <button className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-[#33315B] px-4 py-2 rounded font-semibold">
                  Know Your CIBIL
                </button>
              </Link>
            </nav>
          </div>
        </div>
      )}

      {/* Scroll Progress Bar */}
      <div
        className="fixed bottom-0 left-0 w-full sm:left-0 sm:right-auto"
        style={{
          height: "3.5px",
          zIndex: 999999, // Set max z-index
        }}
      >
        <div
          className="h-full bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347]" // Golden gradient
          style={{
            width: `${scrollProgress}%`, // Scroll progress based on the calculated percentage
            transition: "width 0.1s ease-out",
          }}
        ></div>
      </div>
      {/* Search Popup */}
      {isSearchOpen && (
        <div
          id="search-overlay"
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center transition-opacity duration-500 ease-out"
          onClick={handleOutsideClick} // This will close the modal when clicking outside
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
            onClick={(e) => e.stopPropagation()} // ⬅️ This stops clicks inside the popup from closing it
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
            <div className="flex items-center border border-gray-300 rounded-md overflow-hidden transition-all duration-300 ease-in-out">
              <input
                type="text"
                className="w-full p-3 outline-none text-sm sm:text-base text-black" // ✅ Ensures text is visible
                placeholder="Search..."
              />
              <button className="bg-[#00CDE5] text-white px-4 py-3 text-sm sm:text-base">
                <i className="fa fa-search"></i>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
