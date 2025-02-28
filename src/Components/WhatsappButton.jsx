// import React from "react";

// const WhatsappButton = ({ phoneNumber = "918329005933", message = "Hello, I need help with your services." }) => {
//   const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

//   return (
//     <a
//       href={whatsappLink}
//       target="_blank"
//       rel="noopener noreferrer"
//       className="fixed bottom-5 right-5 bg-[#25D366] text-white p-4 mr-3 rounded-full shadow-lg flex items-center justify-center hover:bg-[#128C7E] transition duration-300"
//     >
//       <i className="fab fa-whatsapp text-2xl"></i> {/* You can use Font Awesome or any WhatsApp icon */}
//     </a>
//   );
// };

// export default WhatsappButton;

// import { Contact } from "lucide-react";
// import React from "react";
// import { Link } from "react-router-dom";

// const WhatsappButton = ({
//   phoneNumber = "918976288431",
//   message = "Hello, I need help with your services.",
// }) => {
//   const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
//     message
//   )}`;

//   return (
//     <div className="fixed right-5 top-[60%] transform -translate-y-1/2 flex flex-col items-center space-y-4 z-50">
//       {/* First WhatsApp Button */}
//       <a
//         href={whatsappLink}
//         target="_blank"
//         rel="noopener noreferrer"
//         className="bg-[#25D366] text-white p-4 rounded-full shadow-lg flex items-center justify-center hover:bg-[#128C7E] transition duration-300 w-14 h-14 sm:w-16 sm:h-16"
//       >
//         <i className="fab fa-whatsapp text-2xl sm:text-3xl"></i>
//       </a>

//       {/* Second WhatsApp Button with Tooltip */}
//       <a
//         className="bg-[white] text-black  rounded-full shadow-lg flex items-center justify-center hover:bg-[#c1b14e] transition duration-300 w-14 h-14 sm:w-16 sm:h-16"
//         title="EMI Calculator" // Tooltip text when hovering
//       >
//         <Link to="/loan-calculator">

//           <i class="fa-solid fa-calculator text-2xl sm:text-3xl"></i>
//         </Link>
//       </a>

//       <a
//         className="bg-[white] text-black  rounded-full shadow-lg flex items-center justify-center hover:bg-[#c1b14e] transition duration-300 w-14 h-14 sm:w-16 sm:h-16"
//         title="Contact Us" // Tooltip text when hovering
//       >
//         <Link to="/contact-us">

//           <i class="fa-solid fa-headset text-2xl sm:text-3xl"></i>
//         </Link>
//       </a>
//     </div>
//   );
// };

// export default WhatsappButton;

import React from "react";
import { Link } from "react-router-dom";
import SEO from "./SEO";

const WhatsappButton = ({
  phoneNumber = "918484032156",
  message = "Hello, I need help with your services.",
}) => {
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <div className="fixed right-5 lg:right-8 top-1/2 transform -translate-y-1/2 flex flex-col items-center space-y-4 z-50 mt-6 lg:mt-12">
      {/* ✅ Add SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />
      {/* WhatsApp Button */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#25D366] text-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#128C7E] transition duration-300 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16"
      >
        <i className="fab fa-whatsapp text-lg sm:text-2xl md:text-3xl"></i>
      </a>

      {/* EMI Calculator Button */}
      <Link
        to="/loan-calculator"
        className="bg-white text-black rounded-full shadow-lg flex items-center justify-center hover:bg-[#c1b14e] transition duration-300 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16"
        title="EMI Calculator"
      >
        <i className="fa-solid fa-calculator text-lg sm:text-2xl md:text-3xl"></i>
      </Link>

      {/* Contact Us Button */}
      <Link
        to="/contact-us"
        className="bg-white text-black rounded-full shadow-lg flex items-center justify-center hover:bg-[#c1b14e] transition duration-300 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16"
        title="Contact Us"
      >
        <i className="fa-solid fa-headset text-lg sm:text-2xl md:text-3xl"></i>
      </Link>
    </div>
  );
};

export default WhatsappButton;
