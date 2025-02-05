import React from "react";
import { MoveRight } from "lucide-react"; // ✅ Correct way to import
import FacebookIcon from "@mui/icons-material/Facebook";
import XIcon from "@mui/icons-material/X";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";

const Footer = () => {
  return (
    <footer className="bg-[#33315b] text-white py-12 font-helvetica">
      <div className="container mx-auto px-6 md:px-20 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo and Description */}
        <div className="mb-6 md:mb-0">
          <div className="flex items-center space-x-2 mb-4">
            <div className="p-2">
              <img
                src="/assets/Loader/Loader.png"
                alt="White Logo"
                className="rounded-full h-20 w-24"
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
              "About Us",
              "Our Services",
              "Meet The Team",
              "Recent News",
              "Contact",
            ].map((item) => (
              <li
                key={item}
                className="relative group cursor-pointer transition-colors duration-300 hover:text-[#00CEE5] block"
              >
                <span className="relative inline-block">
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#00CEE5] transition-all duration-300 group-hover:w-full"></span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Loan Services */}
        <div className="pl-10 mb-6 md:mb-0">
          <h2 className="text-xl font-bold mb-4">Loan Services</h2>
          <ul className="space-y-2 text-[18px]] text-[#c5c5c5]">
            {[
              // "Bike Loan",
              "Home Loan",
              // "Abroad Study Loan",
              // "Business Loan",
              // "Personal Loan",
            ].map((item) => (
              <li
                key={item}
                className="relative group cursor-pointer transition-colors duration-300 hover:text-[#00CEE5]"
              >
                <span className="relative inline-block">
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#00CEE5] transition-all duration-300 group-hover:w-full"></span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Section */}
        <div className="pl-10 mb-6 md:mb-0">
          <h2 className="text-xl font-bold mb-4">Get InTouch</h2>

          {/* Address Section */}
          <p className="relative group text-[18px] mb-2 text-[#c5c5c5] cursor-pointer transition-colors duration-300 hover:text-[#00CEE5]">
            Office No. 8 & 10, Fourth Floor, Business Square, Baner-Pashan Link
            Road Opposite Fortune Square, Baner, Pune, Maharashtra 411021.
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#00CEE5] transition-all duration-300 group-hover:w-full"></span>
          </p>

          {/* Email Section */}
          <div className="flex items-center space-x-4 mb-2 text-[#c5c5c5] text-base">
            <span className="text-[#00CEE5]">
              <i className="fa fa-paper-plane" aria-hidden="true"></i>
            </span>
            <p className="relative group cursor-pointer transition-colors duration-300 hover:text-[#00CEE5]">
              bestloans19@gmail.com
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#00CEE5] transition-all duration-300 group-hover:w-full"></span>
            </p>
          </div>

          {/* Phone Number Section */}
          <div className="flex items-center space-x-4 text-[#c5c5c5] text-base">
            <span className="text-[#00CEE5]">
              <i className="fa fa-phone" aria-hidden="true"></i>
            </span>
            <p className="relative group cursor-pointer transition-colors duration-300 hover:text-[#00CEE5]">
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
        <div className="flex justify-between items-center flex-col md:flex-row">
          {/* Social Section */}
          <div className="flex space-x-6 mb-4 md:mb-0">
            <button
              onClick={() => window.open("https://www.facebook.com", "_blank")}
              className="p-1 rounded-full bg-transparent border border-[gray] hover:bg-[#00CEE5] transform transition-transform duration-300 hover:scale-110"
            >
              <img
                src="/assets/Icons/FacebookIcon.png"
                alt="Facebook Icon"
                className="h-[44px] w-[44px]"
              />
            </button>

            <button
              onClick={() =>
                window.open(
                  "https://www.linkedin.com/company/best-loans-india/?originalSubdomain=in",
                  "_blank"
                )
              }
              className="p-1 rounded-full bg-transparent border border-[gray] hover:bg-[#00CEE5] transform transition-transform duration-300 hover:scale-110"
            >
              <img
                src="/assets/Icons/LinkedinIcon.png"
                alt="LinkedIn Icon"
                className="h-[44px] w-[44px]"
              />
            </button>

            <button
              onClick={() =>
                window.open(
                  "https://www.instagram.com/_besthomeloans_?igsh=MTByZGlxam44YTA3bQ==",
                  "_blank"
                )
              }
              className="p-1 bg-transparent rounded-full border border-[gray] hover:bg-[#00CEE5] transform transition-transform duration-300 hover:scale-110"
            >
              <img
                src="/assets/Icons/InstagramIcon.png"
                alt="Instagram Icon"
                className="h-[44px] w-[44px]"
              />
            </button>

            <button
              onClick={() =>
                window.open(
                  "https://www.google.com/search?q=Best+Loans+by+faceless+loans&stick=H4sIAAAAAAAA_-NgU1I1qDBOSjZKSjM0MDO0MLA0N7S0MqhITjOzNEs0TjMyM0k1MTGwWMQq45RaXKLgk5-YV6yQVKmQlpicmpNaXKyQAxIBABRqP25IAAAA&hl=en&mat=CcsZDTtQ0fzPElcBmzl_pZF7QX7Wpy0pqWpdIIyxy_vKLEip5W25J9YwK7_Su303OLVWaY61_LURfBobIsoMkL4CoX_P-id5EEM4SnzVyabEm6_EP7pYscC02LGsv9QOO10&authuser=0",
                  "_blank"
                )
              }
              className="p-1 bg-transparent rounded-full border border-[gray] hover:bg-[#00CEE5] transform transition-transform duration-300 hover:scale-110"
            >
              <img
                src="/assets/Icons/GoogleBusiness.png"
                alt="Google Business Icon"
                className="h-[44px] w-[44px]"
              />
            </button>
          </div>

          {/* Copyright Section */}
          <div className="text-base text-gray-400 mt-4 md:mt-0">
            © Copyright 2025 By Best Loans.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
