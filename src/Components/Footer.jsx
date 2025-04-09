import React from "react";
import { MapPin, MoveRight } from "lucide-react"; // ✅ Correct way to import
import { Link, useNavigate } from "react-router-dom";
import FacebookIcon from "@mui/icons-material/Facebook";
import XIcon from "@mui/icons-material/X";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import SEO from "./SEO";

const Footer = () => {
  const navigate = useNavigate();

  const handleServiceClick = () => {
    sessionStorage.setItem("skipScrollToTop", "true"); // Set flag
    navigate("/"); // Navigate to Home
    setTimeout(() => {
      const element = document.getElementById("home-cards");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 100); // Delay to ensure navigation happens first
  };

  return (
    <footer className="bg-[#33315b] text-white py-12 font-helvetica">
      {/* ✅ Add SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />
      <div className="container mx-auto px-6 md:px-20 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo and Description */}
        <div className="mb-6 md:mb-0">
          <div className="flex items-center space-x-2 mb-4">
            <div className="p-2">
              <img
                src="/assets/Loader/Loader.png"
                alt="White Logo"
                className=" h-20 w-24"
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-transparent bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] bg-clip-text">
                Best Loans
              </h1>
              <p className="text-white text-base">Ab LOAN Lena Ho Asaan!</p>
            </div>
          </div>

          <p className="text-base mb-6 text-[#c5c5c5]">
            Simplifying home loans with easy approvals, low-interest rates, and
            expert guidance.
          </p>

          <div className="flex items-center border bg-white overflow-hidden w-[300px]">
            <div className="relative w-full">
              {/* Input Wrapper */}
              <div className="flex items-center w-full bg-transparent text-white p-2">
                <input
                  type="email"
                  placeholder="Enter Email"
                  className="p-1 w-full bg-transparent text-black focus:outline-none"
                />
                {/* Placeholder Text */}
                <span className="text-white opacity-50 flex-1"></span>

                {/* Styled Content */}
                <div className="flex items-center space-x-2">
                  <span className="font-extralight opacity-50 text-[gray]">
                    |
                  </span>
                  <MoveRight className="w-5 h-5 text-[#00CEE5]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Explore Section */}
        <div className="pl-10 md:pl-[100px] mb-6 md:mb-0">
          <h2 className="text-xl font-bold mb-4">Explore</h2>
          <ul className="space-y-2 text-[18px] text-[#c5c5c5]">
            {[
              { label: "About Us", path: "/about-us" },
              // { label: "Meet The Team", path: "/team" },
              { label: "Recent News", path: "/blogs" },
              { label: "Contact", path: "/contact-us" },
            ].map((item) => (
              <li
                key={item.label}
                className="relative group cursor-pointer transition-colors duration-300 hover:text-[#00CEE5] block"
              >
                <Link to={item.path} className="relative inline-block">
                  {item.label}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#00CEE5] transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </li>
            ))}
            {/* Special case for "Our Services" */}
            <li
              className="relative group cursor-pointer transition-colors duration-300 hover:text-[#00CEE5] block"
              onClick={handleServiceClick}
            >
              <span className="relative inline-block">
                Our Services
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#00CEE5] transition-all duration-300 group-hover:w-full"></span>
              </span>
            </li>
          </ul>
        </div>

        {/* Loan Services */}
        <div className="pl-10 mb-6 md:mb-0">
          <h2 className="text-xl font-bold mb-4">Loan Services</h2>
          <ul className="space-y-2 text-[18px] text-[#c5c5c5]">
            {[
              { name: "Home Loan", path: "/home-loan" },
              { name: "Loan Against Property", path: "" },
              {
                name: "Lease Rental Discounting",
                path: "",
              },
              { name: "Unsecured Loans", path: "" },
            ].map((item) => (
              <li
                key={item.name}
                className="relative group cursor-pointer transition-colors duration-300 hover:text-[#00CEE5]"
              >
                <Link to={item.path} className="relative inline-block">
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#00CEE5] transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Section */}
        <div className="pl-10 mb-6 md:mb-0">
          <h2 className="text-xl font-bold mb-4">Get InTouch</h2>

          {/* Address Section */}
          <p className="relative group text-[18px] mb-2 text-[#c5c5c5] cursor-pointer transition-colors duration-300 hover:text-[#00CEE5] flex items-start">
            <span className="text-[#00CEE5] mt-1">
              <MapPin />
            </span>
            <span className="ml-2">
              Office No. 8 & 10, Fourth Floor, Business Square, Baner-Pashan
              Link Road Opposite Fortune Square, Baner, Pune, Maharashtra
              411021.
            </span>
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#00CEE5] transition-all duration-300 group-hover:w-full"></span>
          </p>

          {/* Email Section */}
          <div className="flex items-center space-x-4 mb-2 text-[#c5c5c5] text-base">
            <span className="text-[#00CEE5]">
              <i className="fa fa-paper-plane" aria-hidden="true"></i>
            </span>
            <p className="relative group cursor-pointer transition-colors text-lg duration-300 hover:text-[#00CEE5]">
              bestloans19@gmail.com
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#00CEE5] transition-all duration-300 group-hover:w-full"></span>
            </p>
          </div>

          {/* Phone Number Section */}
          <div className="flex items-center space-x-4 text-[#c5c5c5] text-base">
            <span className="text-[#00CEE5]">
              <i className="fa fa-phone" aria-hidden="true"></i>
            </span>
            <p className="relative group cursor-pointer text-lg transition-colors duration-300 hover:text-[#00CEE5]">
              +91 8976288431
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#00CEE5] transition-all duration-300 group-hover:w-full"></span>
            </p>
          </div>
        </div>
      </div>

      {/* Social Icons */}
      <div className="px-[135px] mt-10">
        <div className="border-t border-white-700"></div>
      </div>
      <div className="mt-10 pt-6 px-[135px]">
        <div className="flex flex-col md:flex-row justify-between items-center w-full">
          {/* Social Section */}
          <div className="flex flex-nowrap justify-center md:justify-start gap-x-4 mb-4 md:mb-0">
            {[
              {
                link: "https://www.facebook.com/share/18mbYKfhWv/?mibextid=wwXIfr",
                icon: "FacebookIcon.png",
                alt: "Facebook Icon",
              },
              {
                link: "https://www.linkedin.com/company/best-loans-india/?originalSubdomain=in",
                icon: "LinkedinIcon.png",
                alt: "LinkedIn Icon",
              },
              {
                link: "https://www.instagram.com/_besthomeloans_?igsh=MTByZGlxam44YTA3bQ==",
                icon: "InstagramIcon.png",
                alt: "Instagram Icon",
              },
              {
                link: "https://www.google.com/search?q=Best+Loans+by+faceless+loans&stick=H4sIAAAAAAAA_-NgU1I1qDBOSjZKSjM0MDO0MLA0N7S0MqhITjOzNEs0TjMyM0k1MTGwWMQq45RaXKLgk5-YV6yQVKmQlpicmpNaXKyQAxIBABRqP25IAAAA&hl=en&mat=CcsZDTtQ0fzPElcBmzl_pZF7QX7Wpy0pqWpdIIyxy_vKLEip5W25J9YwK7_Su303OLVWaY61_LURfBobIsoMkL4CoX_P-id5EEM4SnzVyabEm6_EP7pYscC02LGsv9QOO10&authuser=0",
                icon: "GoogleBusiness.png",
                alt: "Google Business Icon",
              },
            ].map((item, index) => (
              <button
                key={index}
                onClick={() => window.open(item.link, "_blank")}
                className="w-[44px] h-[44px] flex items-center justify-center rounded-full bg-transparent border border-gray-400 hover:bg-[#00CEE5] transform transition-transform duration-300 hover:scale-110"
              >
                <img
                  src={`/assets/Icons/${item.icon}`}
                  alt={item.alt}
                  className="w-[35px] h-[35px]" // Adjust the icon size inside the button
                />
              </button>
            ))}
          </div>

          {/* Copyright Section */}
          <div className="text-sm sm:text-base text-gray-400 mt-4 md:mt-0 flex flex-wrap justify-center md:justify-start items-center gap-x-4 md:gap-x-10 text-center md:text-left">
            <span>© Copyright 2025 By Best Loans</span>
            <span>|</span>
            <a
              href="/privacy-policy"
              className="text-gray-400 hover:text-[#00CEE5] transition-colors duration-300"
            >
              Privacy Policy
            </a>
            <span className="hidden md:inline">|</span>{" "}
            {/* Hide separator on small screens */}
            <span className="w-full md:w-auto text-center md:text-left">
              Powered By Faceless Loans
            </span>
            <span>|</span>
            <a
              href="https://bano-digital.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#00CEE5] transition-colors duration-300"
            >
              Created By BANO Digital
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
