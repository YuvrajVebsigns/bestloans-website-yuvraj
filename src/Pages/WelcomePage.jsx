// import { ChevronsRight, CircleDollarSign, MoveRight } from "lucide-react";
// import React from "react";

// const WelcomePage = () => {
//   return (
//     <section className="bg-white py-12 px-6 md:px-20 font-montserrat">
//       <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
//         {/* Left Section */}
//         <div className="flex flex-col gap-6">
//           <div className="relative grid grid-cols-1 gap-4">
//             {/* Professional Image */}
//             <img
//               src="/assets/HomePage/PersonImage.png"
//               alt="Professional"
//               className="h-[597px] w-[570px] object-cover"
//             />

//             {/* Piggy Bank Image */}
//             <img
//               src="/assets/HomePage/PiggyImage.png"
//               alt="Piggy Bank"
//               className="absolute top-0 right-6 h-[185px] w-[268px] object-cover border-[15px] border-white border-t-0 border-r-0"
//             />

//             {/* Years of Experience Section */}
//             <div className="absolute bottom-0 left-0 bg-[#2A2A5C] text-white flex items-center justify-start p-0 w-[270px] h-[170px] border-[15px] border-white border-b-0 border-l-0">
//               {/* Outer Container */}
//               <div className="flex w-full h-full">
//                 {/* Left Side: Years of Experience (Extreme Left) */}
//                 <div className="flex items-center justify-center w-[87px] h-[203px]">
//                   <div className="text-left transform rotate-[-90deg] bg-[#00CDE5] p-[31px] w-[190px] h-[87px] mb-[48px]">
//                     <p className="text-sm uppercase">
//                       Years of <br />
//                       Experience
//                     </p>
//                   </div>
//                 </div>

//                 {/* Right Side: 25+ */}
//                 <div className="ml-auto mt-[34px] flex items-center justify-center w-[203px] h-[87px]">
//                   <p
//                     className="text-6xl font-bold text-white"
//                     style={{
//                       textShadow: `
//       -2px -2px 0 rgba(0, 0, 0, 1), 2px -2px 0 rgba(0, 0, 0, 1), -2px 2px 0 rgba(0, 0, 0, 1), 2px 2px 0 rgba(0, 0, 0, 1)
//     `,
//                     }}
//                   >
//                     <span
//                       style={{
//                         textShadow: `
//         -2px -2px 0 rgba(0, 0, 0, 1), 2px -2px 0 rgba(0, 0, 0, 1), -2px 2px 0 rgba(0, 0, 0, 1), 2px 2px 0 rgba(0, 0, 0, 1)
//       `,
//                       }}
//                     >
//                       2
//                     </span>
//                     <span
//                       style={{
//                         textShadow: `
//         -2px -2px 0 rgba(0, 0, 0, 1), 2px -2px 0 rgba(0, 0, 0, 1), -2px 2px 0 rgba(0, 0, 0, 1), 2px 2px 0 rgba(0, 0, 0, 1)
//       `,
//                       }}
//                     >
//                       5
//                     </span>
//                     <span
//                       style={{
//                         textShadow: `
//         -2px -2px 0 rgba(0, 0, 0, 1), 2px -2px 0 rgba(0, 0, 0, 1), -2px 2px 0 rgba(0, 0, 0, 1), 2px 2px 0 rgba(0, 0, 0, 1)
//       `,
//                       }}
//                     >
//                       +
//                     </span>
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Right Section */}
//         <div className="flex flex-col gap-6">
//           <p className="text-sm uppercase text-blue-500 font-semibold">
//             Welcome to BestLoans
//           </p>
//           <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
//             Leading The Best Loan Company
//           </h1>
//           <p className="text-gray-600">
//             We are trusted by many clients from all over the country. Cras non
//             dui id ex mattis vehicula. Nullam posuere ligula non libero mollis,
//             non ornare sapien rutrum. Quisque vitae risus venenatis, dignissim
//             felis id.
//           </p>
//           <div className="flex items-start gap-4 border-t border-b border-gray-300 pt-6 pb-6">
//             <div className="flex items-center">
//               <div className="bg-[#00CDE5] p-4 rounded-full mr-4 text-white">
//                 <CircleDollarSign />
//               </div>
//               <div>
//                 <h3 className="text-lg font-semibold text-gray-800">
//                   Quick And Easy
//                 </h3>
//                 <p className="text-gray-600">
//                   Lorem ipsum dolor sit amet, consectetur.
//                 </p>
//               </div>
//               <img src="/assets/HomePage/RightSection.png" alt="" />
//             </div>
//           </div>

//           <div className="flex items-center gap-6">
//           <button className="bg-[#00CDE5] gap-[4px] text-white px-6 py-2 font-semibold hover:bg-[#00c3e3] h-[55px] w-[230px] flex items-center justify-center space-x-2">
//               <span className="text-[14px]">KNOW ABOUT US</span>
//               <span className="font-extralight opacity-50">|</span>
//               <ChevronsRight className="w-5 h-5 text-white" />
//             </button>
//             <img
//               src="/assets/HomePage/Person.png"
//               alt=""
//               className="h-[55px] w-[55px]"
//             />
//             <div className="text-left">
//               <p className="text-sm font-medium text-gray-800">Director</p>
//               <p className="font-semibold text-[#2A2A5C] text-[18px]">BestLoans</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default WelcomePage;

import { ChevronsRight, CircleDollarSign, MoveRight } from "lucide-react";
import React from "react";

const WelcomePage = () => {
  return (
    <section className="bg-white py-12 px-6 md:px-20 font-montserrat">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left Section */}
        <div className="flex flex-col gap-6">
          <div className="relative grid grid-cols-1 gap-4">
            {/* Professional Image */}
            <img
              src="/assets/HomePage/PersonImage.png"
              alt="Professional"
              className="h-[597px] w-[570px] object-cover mx-auto md:mx-0"
            />

            {/* Piggy Bank Image */}
            <img
              src="/assets/HomePage/PiggyImage.png"
              alt="Piggy Bank"
              className="absolute top-0 right-6 h-[185px] w-[268px] object-cover border-[15px] border-white border-t-0 border-r-0 hidden md:block"
              />

            {/* Years of Experience Section */}
            <div className="absolute bottom-0 left-0 bg-[#2A2A5C] text-white flex items-center justify-start p-0 w-[270px] h-[170px] border-[15px] border-white border-b-0 border-l-0">
              {/* Outer Container */}
              <div className="flex w-full h-full">
                {/* Left Side: Years of Experience (Extreme Left) */}
                <div className="flex items-center justify-center w-[87px] h-[203px]">
                  <div className="text-left transform rotate-[-90deg] bg-[#00CDE5] p-[31px] w-[190px] h-[87px] mb-[48px]">
                    <p className="text-sm uppercase">
                      Years of <br />
                      Experience
                    </p>
                  </div>
                </div>

                {/* Right Side: 25+ */}
                <div className="ml-auto mt-[34px] flex items-center justify-center w-[203px] h-[87px]">
                  <p
                    className="text-6xl font-bold text-white"
                    style={{
                      textShadow: `-2px -2px 0 rgba(0, 0, 0, 1), 2px -2px 0 rgba(0, 0, 0, 1), -2px 2px 0 rgba(0, 0, 0, 1), 2px 2px 0 rgba(0, 0, 0, 1)`,
                    }}
                  >
                    <span
                      style={{
                        textShadow: `-2px -2px 0 rgba(0, 0, 0, 1), 2px -2px 0 rgba(0, 0, 0, 1), -2px 2px 0 rgba(0, 0, 0, 1), 2px 2px 0 rgba(0, 0, 0, 1)`,
                      }}
                    >
                      1
                    </span>
                    <span
                      style={{
                        textShadow: `-2px -2px 0 rgba(0, 0, 0, 1), 2px -2px 0 rgba(0, 0, 0, 1), -2px 2px 0 rgba(0, 0, 0, 1), 2px 2px 0 rgba(0, 0, 0, 1)`,
                      }}
                    >
                      0
                    </span>
                    <span
                      style={{
                        textShadow: `-2px -2px 0 rgba(0, 0, 0, 1), 2px -2px 0 rgba(0, 0, 0, 1), -2px 2px 0 rgba(0, 0, 0, 1), 2px 2px 0 rgba(0, 0, 0, 1)`,
                      }}
                    >
                      +
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex flex-col gap-6">
          <p className="text-sm uppercase text-blue-500 font-semibold">
            Welcome to BestLoans
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
            Leading The Best Loan Company
          </h1>
          <p className="text-gray-600">
            We are trusted by many clients from all over the country. Cras non
            dui id ex mattis vehicula. Nullam posuere ligula non libero mollis,
            non ornare sapien rutrum. Quisque vitae risus venenatis, dignissim
            felis id.
          </p>
          <div className="flex items-start gap-4 border-t border-b border-gray-300 pt-6 pb-6 flex-col md:flex-row">
            <div className="flex items-center flex-col md:flex-row">
              <div className="bg-[#00CDE5] p-4 rounded-full mr-4 text-white">
                <CircleDollarSign />
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-lg font-semibold text-gray-800">
                  Quick And Easy
                </h3>
                <p className="text-gray-600">
                  Lorem ipsum dolor sit amet, consectetur.
                </p>
              </div>
              <img
                src="/assets/HomePage/RightSection.png"
                alt=""
                className="mt-4 md:mt-0"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button className="bg-[#00CDE5] gap-[4px] text-white px-6 py-2 font-semibold hover:bg-[#00c3e3] h-[55px] w-[230px] flex items-center justify-center space-x-2">
              <span className="text-[14px]">KNOW ABOUT US</span>
              <span className="font-extralight opacity-50">|</span>
              <ChevronsRight className="w-5 h-5 text-white" />
            </button>
            <img
              src="/assets/HomePage/Person.png"
              alt=""
              className="h-[55px] w-[55px]"
            />
            <div className="text-left">
              <p className="text-sm font-medium text-gray-800">Director</p>
              <p className="font-semibold text-[#2A2A5C] text-[18px]">
                BestLoans
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomePage;
