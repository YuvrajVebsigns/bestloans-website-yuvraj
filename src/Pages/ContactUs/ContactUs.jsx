// import React from "react";
// import Header from "../../Components/Header";
// import Footer from "../../Components/Footer";

// const ContactUs = () => {
//   return (
//     <div>
//       <Header style={{ backgroundColor: "#ffffff", color: "black" }} />

//       {/* Hero Section */}
//       <div
//         className="relative font-montserrat bg-cover bg-center bg-no-repeat h-[200px] sm:h-[312px] mt-24 flex items-center justify-center"
//         style={{
//           backgroundImage: `url('/assets/Calculator/CalculatorHeader.jpg')`,
//         }}
//       >
//         <div className="absolute inset-0 bg-[#1B1B3A] bg-opacity-50"></div>
//         <div className="relative z-10 text-center text-white">
//           <h1 className="text-3xl sm:text-5xl font-bold mb-3">Contact Us</h1>
//           <p className="text-sm sm:text-base font-semibold">
//             <span className="text-gray-300">Home</span> &gt;&nbsp;
//             <span className="text-[#00CDE5]">Contact Us</span>
//           </p>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="bg-white py-16 px-10 font-montserrat">
//         <div className="grid md:grid-cols-2 gap-8">
//           {/* Left Section */}
//           <div className="relative">
//             <img
//               src="/assets/ContactUs/ContactUs.jpg"
//               alt="Money Handling"
//               className=" w-full"
//             />
//             <div className="absolute bottom-10 left-10 bg-white p-6 border-l-4 border-cyan-500">
//               <div className="mb-4">
//                 <p className="text-cyan-500 font-semibold">Mailing Address</p>
//                 <p className="text-gray-700 text-sm">
//                   901 N Pitt Str., Suite 170 Alexandria, USA
//                 </p>
//               </div>
//               <div className="mb-4">
//                 <p className="text-cyan-500 font-semibold">Quick Contact</p>
//                 <p className="text-gray-700 text-sm">(406) 555-0120</p>
//               </div>
//               <div>
//                 <p className="text-cyan-500 font-semibold">Support Email</p>
//                 <p className="text-gray-700 text-sm">info@bestloans.com</p>
//               </div>
//             </div>
//           </div>

//           {/* Right Section */}
//           <div className="flex items-center justify-center min-h-screen bg-gray-50 p-8">
//             <div className="bg-transparent p-4 ">
//               <h2 className="text-2xl font-bold text-gray-800 mb-10">
//                 Leave Us A Message
//               </h2>
//               <form>
//                 <div className="grid grid-cols-2 gap-4 mb-10">
//                   <input
//                     type="text"
//                     placeholder="Your Name"
//                     className="col-span-1 p-4   w-full text-gray-700"
//                   />
//                   <input
//                     type="email"
//                     placeholder="Your Email"
//                     className="col-span-1 p-4   w-full text-gray-700"
//                   />
//                 </div>
//                 <div className="mb-10">
//                   <input
//                     type="number"
//                     placeholder="Your Mobile Number"
//                     className="col-span-1 p-4   w-full text-gray-700"
//                   />
//                 </div>
//                 <div className="mb-10">
//                   <textarea
//                     placeholder="Write Message"
//                     className="w-full p-4   text-gray-700 h-32"
//                   ></textarea>
//                 </div>
//                 <button
//                   type="submit"
//                   className="bg-cyan-500 text-white px-6 py-3  font-semibold hover:bg-cyan-600 transition"
//                 >
//                   Send Message
//                 </button>
//               </form>
//             </div>
//           </div>
//         </div>
//       </div>
//       <div>
//         <iframe
//           src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19062.643056639008!2d73.77788667333876!3d18.55113777401739!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf1061809719%3A0xcf696a3f264e4408!2sBest%20Loans%20by%20faceless%20loans!5e0!3m2!1sen!2sin!4v1736837326864!5m2!1sen!2sin"
//           width="700"
//           height="450"
//           style={{ border: 0, width: "100%", height: "100vh" }}
//           allowFullScreen
//           loading="lazy"
//           referrerPolicy="no-referrer-when-downgrade"
//         ></iframe>
//       </div>

//       <Footer />
//     </div>
//   );
// };

// export default ContactUs;

import React from "react";
import Header from "../../Components/Header";
import Footer from "../../Components/Footer";
import { motion } from "framer-motion";

const ContactUs = () => {
  return (
    <div>
      <Header style={{ backgroundColor: "#ffffff", color: "black" }} />

      {/* Hero Section */}
      <div
        className="relative font-montserrat bg-cover bg-center bg-no-repeat h-[200px] sm:h-[312px] mt-24 flex items-center justify-center"
        style={{
          backgroundImage: `url('/assets/Calculator/CalculatorHeader.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-[#1B1B3A] bg-opacity-50"></div>
        <div className="relative z-10 text-center text-white">
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-3">
            Contact Us
          </h1>
          <p className="text-sm sm:text-base font-semibold">
            <span className="text-gray-300">Home</span> &gt;&nbsp;
            <span className="text-[#00CDE5]">Contact Us</span>
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white py-10 sm:py-16 px-6 sm:px-10 font-montserrat">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Section */}
          <div className="relative">
            <motion.img
              src="/assets/ContactUs/ContactUs.jpg"
              alt="Money Handling"
              className="w-full"
              initial={{ opacity: 0, x: -100 }} // Starts off-screen to the left
              animate={{ opacity: 1, x: 0 }} // Moves into place
              transition={{ duration: 0.8, ease: "easeOut" }} // Smooth transition
            />

            <motion.div
              className="absolute bottom-5 sm:bottom-10 left-5 sm:left-10 bg-white p-4 sm:p-6 border-l-4 border-cyan-500"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="mb-4">
                <p className="text-cyan-500 font-semibold">Mailing Address</p>
                <p className="text-gray-700 text-sm">
                  Office No. 8 & 10, Fourth Floor, Business Square, <br /> Baner-Pashan
                  Link Road Opposite Fortune Square, <br /> Baner, Pune, Maharashtra
                  411021.
                </p>
              </div>
              <div className="mb-4">
                <p className="text-cyan-500 font-semibold">Quick Contact</p>
                <p className="text-gray-700 text-sm">(+91) 9960718224</p>
              </div>
              <div>
                <p className="text-cyan-500 font-semibold">Support Email</p>
                <p className="text-gray-700 text-sm">
                  faceless.loans1@gmail.com
                </p>
              </div>
            </motion.div>
          </div>
          {/* Right Section */}
          <motion.div
            className="flex items-center justify-center sm:min-h-screen bg-gray-50 p-4 sm:p-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="w-full max-w-md">
              <motion.h2
                className="text-xl sm:text-2xl font-semibold text-[#2B2B5E] mb-6 sm:mb-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Leave Us A Message
              </motion.h2>

              <form>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 sm:mb-10">
                  <motion.input
                    type="text"
                    placeholder="Your Name"
                    className="col-span-1 p-3 sm:p-4 w-full text-gray-700"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                  />
                  <motion.input
                    type="email"
                    placeholder="Your Email"
                    className="col-span-1 p-3 sm:p-4 w-full text-gray-700"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                  />
                </div>
                <motion.div
                  className="mb-6 sm:mb-10"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  <input
                    type="number"
                    placeholder="Your Mobile Number"
                    className="p-3 sm:p-4 w-full text-gray-700"
                  />
                </motion.div>
                <motion.div
                  className="mb-6 sm:mb-10"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  <textarea
                    placeholder="Write Message"
                    className="w-full p-3 sm:p-4 text-gray-700 h-28 sm:h-32"
                  ></textarea>
                </motion.div>
                <motion.button
                  type="submit"
                  className="bg-cyan-500 text-white px-4 py-2 sm:px-6 sm:py-3 font-semibold hover:bg-cyan-600 transition w-full sm:w-auto"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                >
                  Send Message
                </motion.button>
              </form>
            </div>
          </motion.div>
          
        </div>
      </div>

      {/* Map Section */}
      {/* <div className="w-full h-64 sm:h-[450px]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19062.643056639008!2d73.77788667333876!3d18.55113777401739!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf1061809719%3A0xcf696a3f264e4408!2sBest%20Loans%20by%20faceless%20loans!5e0!3m2!1sen!2sin!4v1736837326864!5m2!1sen!2sin"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full"
        ></iframe>
      </div> */}

      <Footer />
    </div>
  );
};

export default ContactUs;
