// import { ChevronsRight, CircleDollarSign, HandCoins } from "lucide-react";
// import React from "react";

// const WhyChooseBL = () => {
//   return (
//     <div
//       className="bg-[#1B1B3A] text-white py-28 pl-16 relative h-[100vh] font-montserrat"
//       style={{
//         backgroundImage: 'url("/assets/HomePage/WhyChooseBG.png")',
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//         backgroundBlendMode: "overlay",
//         backgroundColor: "#1B1B3A", // Ensures the background color stays
//       }}
//     >
//       {" "}
//       <div className="max-w-7xl ml-10 flex flex-col md:flex-row items-center">
//         {/* Text Content */}
//         <div className="md:w-1/2 mb-10 md:mb-0">
//           {/* Heading */}
//           <p className="text-[#00CDE5] font-semibold tracking-wide uppercase">
//             What We're Doing
//           </p>
//           <h2 className="text-3xl font-bold text-white mt-2 mb-4">
//             Why You Should Choose <br />
//             BestLoans?
//           </h2>
//           <p className="text-gray-400 mb-6">
//             We are trusted by many clients from all over the country. Cras non
//             dui id ex mattis vehicula. Nullam posuere ligula non libero mollis,
//             non ornare sapien rutrum. Quisque vitae risus venenatis.
//           </p>

//           {/* Features */}
//           <div className=" border-[#9696B7] border-[0.5px] mb-8"></div>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
//             {/* Feature 1 */}
//             <div className="flex items-center">
//               <div className="bg-[#00CDE5] p-4 rounded-full mr-4 text-white">
//                 <HandCoins />
//               </div>
//               <div>
//                 <h3 className="font-semibold text-xl mb-2">Lower Rates</h3>
//                 <p className="text-gray-400 text-base">
//                   Radical Candor Upsell
//                   <br />
//                   This Is A No-Brainer
//                 </p>
//               </div>
//             </div>
//             {/* Feature 2 */}
//             <div className="flex items-center">
//               <div className="bg-[#00CDE5] p-4 rounded-full mr-4 text-white">
//                 <CircleDollarSign />
//               </div>
//               <div>
//                 <h3 className="font-semibold text-xl mb-2">Quick And Easy</h3>
//                 <p className="text-gray-400 text-base">
//                   Back To The Drawing-Board Show Grit
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Button */}
//           <button className="bg-transparent mt-16 border gap-[4px] text-white px-6 py-4 font-semibold hover:bg-[#00c3e3] h-[55px] w-[250px] flex items-center justify-center space-x-2">
//             <span className="text-[14px] uppercase">Request For Loan</span>
//             <span className="font-extralight opacity-50">|</span>
//             <ChevronsRight className="w-5 h-5 text-white" />
//           </button>
//         </div>

//         {/* Image Section */}
//         <img
//           src="/assets/HomePage/RotatingImg.png"
//           alt="Round Image"
//           className="absolute right-[450px] top-[120px] transform -translate-x-1/2 w-[90px] h-[90px] object-cover rounded-full animate-rotate"
//         />

//         <div className="ml-[150px] relative  z-10">
//           <div className="rounded-l-full border-4 border-l-[4px] border-[#00CDE5] overflow-hidden">
//             <img
//               src="/assets/HomePage/WhyChooseCurveImg.jpg" // Replace with actual image URL
//               alt="Team Meeting"
//               className="w-[600px] h-[350px]"
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default WhyChooseBL;

import { ChevronsRight, CircleDollarSign, HandCoins } from "lucide-react";
import React from "react";

const WhyChooseBL = () => {
  return (
    <div
      className="bg-[#1B1B3A] text-white py-16 md:py-28 px-6 md:pl-16 relative h-auto md:h-[100vh] font-montserrat"
      style={{
        backgroundImage: 'url("/assets/HomePage/WhyChooseBG.png")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundBlendMode: "overlay",
        backgroundColor: "#1B1B3A", // Ensures the background color stays
      }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center">
        {/* Text Content */}
        <div className="md:w-1/2 mb-10 md:mb-0">
          {/* Heading */}
          <p className="text-[#00CDE5] font-semibold tracking-wide uppercase">
            What We're Doing
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-white mt-2 mb-4">
            Why You Should Choose <br />
            BestLoans?
          </h2>
          <p className="text-gray-400 mb-6">
            BestLoans is an unique platform where you can apply & get home
            loans with best offers comfortably from your home without having to
            go through the hassle of manually processing with multiple banks
            separately.
          </p>

          {/* Features */}
          <div className="border-[#9696B7] border-[0.5px] mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Feature 1 */}
            <div className="flex items-start">
              <div className="bg-[#00CDE5] p-4 rounded-full mr-4 text-white">
                <HandCoins />
              </div>
              <div>
                <h3 className="font-semibold text-lg md:text-xl mb-2">
                  Lower Rates
                </h3>
                <p className="text-gray-400 text-sm md:text-base">
                  Radical Candor Upsell
                  <br />
                  This Is A No-Brainer
                </p>
              </div>
            </div>
            {/* Feature 2 */}
            <div className="flex items-start">
              <div className="bg-[#00CDE5] p-4 rounded-full mr-4 text-white">
                <CircleDollarSign />
              </div>
              <div>
                <h3 className="font-semibold text-lg md:text-xl mb-2">
                  Quick And Easy
                </h3>
                <p className="text-gray-400 text-sm md:text-base">
                  Back To The Drawing-Board Show Grit
                </p>
              </div>
            </div>
          </div>

          {/* Button */}
          <button className="bg-transparent mt-8 md:mt-16 border gap-[4px] text-white px-4 md:px-6 py-2 md:py-4 font-semibold hover:bg-[#00c3e3] flex items-center justify-center space-x-2">
            <span className="text-xs md:text-[14px] uppercase">
              Request For Loan
            </span>
            <span className="font-extralight opacity-50">|</span>
            <ChevronsRight className="w-4 h-4 md:w-5 md:h-5 text-white" />
          </button>
        </div>

        {/* Image Section */}
        <div className="relative flex justify-center items-center md:w-1/2">
          {/* Rotating Image */}
          <img
            src="/assets/HomePage/RotatingImg.png"
            alt="Round Image"
            className="absolute md:right-[100px] md:top-[50px] w-[70px] h-[70px] md:w-[90px] md:h-[90px] object-cover rounded-full animate-rotate"
          />

          {/* Meeting Image */}
          <div className="relative ml-10 mt-10 md:mt-0 z-10">
            <div className="rounded-l-full border-4 border-[#00CDE5] overflow-hidden">
              <img
                src="/assets/HomePage/WhyChooseCurveImg.jpg"
                alt="Team Meeting"
                className="w-[300px] h-[200px] md:w-[600px] md:h-[350px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseBL;
