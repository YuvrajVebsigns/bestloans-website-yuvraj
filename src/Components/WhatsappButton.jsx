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

import React from "react";

const WhatsappButton = ({
  phoneNumber = "918329005933",
  message = "Hello, I need help with your services.",
}) => {
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 bg-[#25D366] text-white p-4 rounded-full shadow-lg flex items-center justify-center hover:bg-[#128C7E] transition duration-300 w-14 h-14 sm:w-16 sm:h-16 z-50"
    >
      <i className="fab fa-whatsapp text-2xl sm:text-3xl"></i>
    </a>
  );
};

export default WhatsappButton;


