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

import { Contact } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

const WhatsappButton = ({
  phoneNumber = "918976288431",
  message = "Hello, I need help with your services.",
}) => {
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <div className="fixed right-5 top-[60%] transform -translate-y-1/2 flex flex-col items-center space-y-4 z-50">
      {/* First WhatsApp Button */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#25D366] text-white p-4 rounded-full shadow-lg flex items-center justify-center hover:bg-[#128C7E] transition duration-300 w-14 h-14 sm:w-16 sm:h-16"
      >
        <i className="fab fa-whatsapp text-2xl sm:text-3xl"></i>
      </a>

      {/* Second WhatsApp Button with Tooltip */}
      <a
        className="bg-[white] text-black  rounded-full shadow-lg flex items-center justify-center hover:bg-[#c1b14e] transition duration-300 w-14 h-14 sm:w-16 sm:h-16"
        title="EMI Calculator" // Tooltip text when hovering
      >
        <Link to="/loan-calculator">
          {/* <img
            src="/assets/HomePage/CalcPopup.jpg"
            alt="EMI Calculator"
            className="w-full h-full object-cover rounded-full"
          /> */}
          <i class="fa-solid fa-calculator text-2xl sm:text-3xl"></i>
        </Link>
      </a>

      <a
        className="bg-[white] text-black  rounded-full shadow-lg flex items-center justify-center hover:bg-[#c1b14e] transition duration-300 w-14 h-14 sm:w-16 sm:h-16"
        title="Contact Us" // Tooltip text when hovering
      >
        <Link to="/contact-us">
          {/* <img
            src="/assets/HomePage/ContactPopup.jpg"
            alt="Contact Us"
            className="w-full h-full object-cover rounded-full"
          /> */}
          <i class="fa-solid fa-headset text-2xl sm:text-3xl"></i>
        </Link>
      </a>
    </div>
  );
};

export default WhatsappButton;
