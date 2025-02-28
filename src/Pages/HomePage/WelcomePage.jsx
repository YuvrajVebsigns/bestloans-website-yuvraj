// import { ChevronsRight, CircleDollarSign, MoveRight } from "lucide-react";
// import React from "react";

// const WelcomePage = () => {
//   return (
//     <section className="bg-white py-12 px-6 md:px-20 font-helvetica">
//       <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
//         {/* Left Section */}
//         <div className="flex flex-col gap-6">
//           <div className="relative grid grid-cols-1 gap-4">
//             {/* Professional Image */}
//             <img
//               src="/assets/HomePage/PersonImage.png"
//               alt="Professional"
//               className="h-[597px] w-[570px] object-cover mx-auto md:mx-0"
//             />

//             {/* Piggy Bank Image */}
//             <img
//               src="/assets/HomePage/PiggyImage.png"
//               alt="Piggy Bank"
//               className="absolute top-0 right-6 h-[185px] w-[268px] object-cover border-[15px] border-white border-t-0 border-r-0 hidden md:block"
//               />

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
//                       textShadow: `-2px -2px 0 rgba(0, 0, 0, 1), 2px -2px 0 rgba(0, 0, 0, 1), -2px 2px 0 rgba(0, 0, 0, 1), 2px 2px 0 rgba(0, 0, 0, 1)`,
//                     }}
//                   >
//                     <span
//                       style={{
//                         textShadow: `-2px -2px 0 rgba(0, 0, 0, 1), 2px -2px 0 rgba(0, 0, 0, 1), -2px 2px 0 rgba(0, 0, 0, 1), 2px 2px 0 rgba(0, 0, 0, 1)`,
//                       }}
//                     >
//                       1
//                     </span>
//                     <span
//                       style={{
//                         textShadow: `-2px -2px 0 rgba(0, 0, 0, 1), 2px -2px 0 rgba(0, 0, 0, 1), -2px 2px 0 rgba(0, 0, 0, 1), 2px 2px 0 rgba(0, 0, 0, 1)`,
//                       }}
//                     >
//                       0
//                     </span>
//                     <span
//                       style={{
//                         textShadow: `-2px -2px 0 rgba(0, 0, 0, 1), 2px -2px 0 rgba(0, 0, 0, 1), -2px 2px 0 rgba(0, 0, 0, 1), 2px 2px 0 rgba(0, 0, 0, 1)`,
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
//           <div className="flex items-start gap-4 border-t border-b border-gray-300 pt-6 pb-6 flex-col md:flex-row">
//             <div className="flex items-center flex-col md:flex-row">
//               <div className="bg-[#00CDE5] p-4 rounded-full mr-4 text-white">
//                 <CircleDollarSign />
//               </div>
//               <div className="text-center md:text-left">
//                 <h3 className="text-lg font-semibold text-gray-800">
//                   Quick And Easy
//                 </h3>
//                 <p className="text-gray-600">
//                   Lorem ipsum dolor sit amet, consectetur.
//                 </p>
//               </div>
//               <img
//                 src="/assets/HomePage/RightSection.png"
//                 alt=""
//                 className="mt-4 md:mt-0"
//               />
//             </div>
//           </div>

//           <div className="flex items-center gap-6">
//             <button className="bg-[#00CDE5] gap-[4px] text-white px-6 py-2 font-semibold hover:bg-[#00c3e3] h-[55px] w-[230px] flex items-center justify-center space-x-2">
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
//               <p className="font-semibold text-[#2A2A5C] text-[18px]">
//                 BestLoans
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default WelcomePage;

import { ChevronsRight, BadgeIndianRupee } from "lucide-react";
import { motion } from "framer-motion";
import React from "react";
import { Link } from "react-router-dom";
import SEO from "../../Components/SEO";

const WelcomePage = () => {
  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="bg-white py-12 px-6 md:px-20 font-helvetica">
      {/* ✅ Add SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />
      <motion.div
        className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* Left Section */}
        <motion.div className="flex flex-col gap-6" variants={fadeUp}>
          <div className="relative grid grid-cols-1 gap-4">
            {/* Professional Image */}
            <motion.img
              src="/assets/HomePage/PersonImage.jpg"
              alt="Professional"
              className="h-[597px] w-[570px] object-cover mx-auto md:mx-0"
              variants={fadeUp}
            />

            {/* Piggy Bank Image */}
            <motion.img
              src="/assets/HomePage/HomeKey.jpg"
              alt="Home with Keys"
              className="absolute top-0 right-6 h-[185px] w-[268px] object-cover border-[15px] border-white border-t-0 border-r-0 hidden md:block"
              variants={fadeUp}
              transition={{ delay: 0.2 }}
            />

            {/* Years of Experience Section */}
            <motion.div
              className="absolute bottom-0 left-0 bg-[#2A2A5C] text-white flex items-center justify-start p-0 w-[270px] h-[170px] border-[15px] border-white border-b-0 border-l-0"
              variants={fadeUp}
              transition={{ delay: 0.4 }}
            >
              {/* Outer Container */}
              <div className="flex w-full h-full">
                {/* Left Side */}
                <div className="flex items-center justify-center w-[87px] h-[203px]">
                  <div className="text-left transform rotate-[-90deg] bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] p-[31px] w-[190px] h-[87px] mb-[48px]">
                    <p className="text-sm uppercase">
                      Years of <br />
                      Experience
                    </p>
                  </div>
                </div>

                {/* Right Side */}
                <div className="ml-auto mt-[34px] flex items-center justify-center w-[203px] h-[87px]">
                  <p className="text-6xl font-bold text-white">10+</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Section */}
        <motion.div
          className="flex flex-col gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* First Section */}
          <motion.div variants={fadeUp}>
            <p className="text-sm uppercase text-blue-500 font-semibold">
              Welcome to BestLoans
            </p>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mt-5">
              Leading The Best Home Loan Company
            </h1>
            <p className="text-gray-600 mt-5">
              {/* We are trusted by many clients from all over the country. Cras non
              dui id ex mattis vehicula. Nullam posuere ligula non libero
              mollis, non ornare sapien rutrum. Quisque vitae risus venenatis,
              dignissim felis id. */}
              At Best Loans, we believe in making your dreams of owning a home
              come true. With a mission to simplify home loan processes, we
              offer low-interest rates, instant approvals, and a seamless
              digital experience.
              <br />
              <br />
              Whether you're buying your first home or investing in your future,
              our expert team and cutting-edge technology ensure that your
              journey is hassle-free and rewarding.
            </p>
          </motion.div>

          {/* Second Section */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { delay: 0.2, duration: 0.6 },
              },
            }}
          >
            <div className="flex items-start gap-4 border-t border-b border-gray-300 pt-6 pb-6 flex-col md:flex-row">
              <div className="flex items-center flex-col md:flex-row">
                <div className="bg-[#00CDE5] p-4 rounded-full mr-4 text-white hover:bg-gradient-to-r hover:from-gray-400 hover:to-yellow-500 transition-all duration-500 ease-in-out transform hover:scale-105">
                  <BadgeIndianRupee />
                </div>

                <div className="text-center md:text-left">
                  <h3 className="text-lg font-semibold text-gray-800">
                    Quick And Easy
                  </h3>
                  <p className="text-gray-600">
                    Your dream home is closer than you think—let us help you get
                    there!
                  </p>
                </div>
                <img
                  src="/assets/HomePage/RightSection.jpg"
                  alt=""
                  className="mt-4 h-[130px] md:mt-0"
                />
              </div>
            </div>
          </motion.div>

          {/* Third Section */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { delay: 0.4, duration: 0.6 },
              },
            }}
          >
            <div className="flex flex-col sm:flex-row items-center sm:items-center gap-4 sm:gap-6">
              {/* Button */}
              <Link to="/about-us" className="w-full sm:w-auto">
                <button className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-[#2A2A5C] px-6 py-2 font-semibold hover:from-[#C69347] hover:via-[#F4DA99] hover:to-[#BA8F40] h-[48px] sm:h-[55px] w-full sm:w-[230px] flex items-center justify-center space-x-2 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                  <span className="text-[12px] sm:text-[14px]">
                    KNOW ABOUT US
                  </span>
                  <span className="font-extralight opacity-50">|</span>
                  <ChevronsRight className="w-4 h-4 sm:w-5 sm:h-5 text-[#2A2A5C]" />
                </button>
              </Link>

              {/* Director Image */}
              <img
                src="/assets/HomePage/Director.png"
                alt="Director"
                className="w-12 h-12 sm:w-[55px] sm:h-[55px] object-cover rounded-full"
              />

              {/* Text Section */}
              <div className="text-center sm:text-left">
                <p className="text-xs sm:text-sm font-medium text-gray-800">
                  Director
                </p>
                <p className="font-semibold text-[#2A2A5C] text-[16px] sm:text-[18px]">
                  BestLoans
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default WelcomePage;
