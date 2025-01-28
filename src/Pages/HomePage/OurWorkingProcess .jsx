// import React from "react";

// // Data for steps
// const steps = [
//   {
//     id: 1,
//     title: "Application Submit",
//     description:
//       "In a free hour, when our power of choice is untrammelled and when nothing prevents.",
//     image: "/assets/HomePage/Application.png", // Replace with actual image URL
//     step: "Step 01",
//   },
//   {
//     id: 2,
//     title: "Review & Verification",
//     description:
//       "Back to the drawing-board show grit, for we should have a meeting to discuss the details.",
//     image: "/assets/HomePage/Review.png", // Replace with actual image URL
//     step: "Step 02",
//   },
//   {
//     id: 3,
//     title: "Loan Approval",
//     description:
//       "Hit the ground running, do I have consent to record this meeting quick sync helicopter view.",
//     image: "/assets/HomePage/Approval.png", // Replace with actual image URL
//     step: "Step 03",
//   },
//   {
//     id: 4,
//     title: "Loan Disbursement",
//     description:
//       "Radical candor upsell this is a no-brainer no need to talk to users, just base it on the facts.",
//     image: "/assets/HomePage/Disburst.png", // Replace with actual image URL
//     step: "Step 04",
//   },
// ];

// const OurWorkingProcess = () => {
//   return (
//     <div className="bg-white py-16 px-6">
//       <div className="max-w-7xl mx-auto">
//         {/* Heading */}
//         <div className="text-center mb-12">
//           <p className="text-blue-500 font-semibold tracking-wide uppercase">
//             How It Works
//           </p>
//           <h2 className="text-3xl font-bold text-gray-800 mt-2">
//             Our Working Process
//           </h2>
//         </div>

//         {/* Steps */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
//           {steps.map((step) => (
//             <div key={step.id} className="text-center relative ">
//               {/* Step Number */}
//               <span className="text-sm font-bold text-white bg-[#00CDE5] px-3 py-1 rounded-full absolute top-10 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
//                 {step.step}
//               </span>
//               {/* Image */}
//               <div className="relative z-20 w-32 h-32 mx-auto mt-10">
//                 <img
//                   src={step.image}
//                   alt={step.title}
//                   className="w-full h-full rounded-full object-cover  z-20 absolute top-[30px] left-1/2 transform -translate-x-1/2"
//                 />
//               </div>
//               <div className="relative z-10 mx-auto mb-4">
//                 <div
//                   className="relative z-0 left-[70px] md:left-0 lg:left-6"
//                   dangerouslySetInnerHTML={{
//                     __html: `
//       <svg width="242" height="67" viewBox="0 0 242 67" fill="none" xmlns="http://www.w3.org/2000/svg">
//         <path d="M239.497 33.8939L207.961 65.4318H4L35.5698 33.8939L4 2.35596H207.961L239.497 33.8939Z" stroke="#00CDE5" stroke-width="3"/>
//       </svg>
//     `,
//                   }}
//                 />

//                 <div
//                   className="absolute left-1/2 -translate-x-1/2 top-[20px] z-0 opacity-30"
//                   dangerouslySetInnerHTML={{
//                     __html: `
//       <svg width="136" height="32" viewBox="0 0 136 32" fill="none" xmlns="http://www.w3.org/2000/svg">
//         <path d="M67.9555 0.758301C105.486 0.758301 135.894 7.52133 135.894 15.8938C135.894 24.2491 105.469 31.0292 67.9555 31.0292C30.425 31.0292 7.21871e-06 24.2491 7.21871e-06 15.8938C-0.0171143 7.53845 30.425 0.758301 67.9555 0.758301Z" fill="#000000" opacity="0.1"/>
//       </svg>
//     `,
//                   }}
//                 />
//               </div>

//               {/* Content */}
//               <h3 className="text-lg font-semibold text-gray-800 mb-2">
//                 {step.title}
//               </h3>
//               <p className="text-gray-500">{step.description}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OurWorkingProcess;

import React from "react";
import { motion } from "framer-motion";

// Data for steps
const steps = [
  {
    id: 1,
    title: "Application Submit",
    description:
      "In a free hour, when our power of choice is untrammelled and when nothing prevents.",
    image: "/assets/HomePage/Application.png", // Replace with actual image URL
    step: "Step 01",
  },
  {
    id: 2,
    title: "Review & Verification",
    description:
      "Back to the drawing-board show grit, for we should have a meeting to discuss the details.",
    image: "/assets/HomePage/Verify.jpg", // Replace with actual image URL
    step: "Step 02",
  },
  {
    id: 3,
    title: "Loan Approval",
    description:
      "Hit the ground running, do I have consent to record this meeting quick sync helicopter view.",
    image: "/assets/HomePage/Approval.jpg", // Replace with actual image URL
    step: "Step 03",
  },
  {
    id: 4,
    title: "Loan Disbursement",
    description:
      "Radical candor upsell this is a no-brainer no need to talk to users, just base it on the facts.",
    image: "/assets/HomePage/Disburst.jpg", // Replace with actual image URL
    step: "Step 04",
  },
];

const OurWorkingProcess = () => {
  // Animation for each step
  const stepVariants = {
    hidden: { opacity: 0, x: -100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20,
        delay: 0.2, // Delay for smooth animation
      },
    },
  };

  return (
    <div className="bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-blue-500 font-semibold tracking-wide uppercase">
            How It Works
          </p>
          <h2 className="text-3xl font-bold text-gray-800 mt-2">
            Our Working Process
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              className="text-center relative"
              variants={stepVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.8 }} // Trigger animation when 80% of the element is in view
              transition={{ delay: index * 0.3 }} // Sequential delay based on index
            >
              {/* Step Number */}
              <span className="text-sm font-bold text-white bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] px-3 py-1 rounded-full absolute top-10 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                {step.step}
              </span>
              {/* Image */}
              <div className="relative z-20 w-32 h-32 mx-auto mt-10">
                <img
                  src={step.image}
                  alt={step.title}
                  className="w-full h-full rounded-full object-cover z-20 absolute top-[30px] left-1/2 transform -translate-x-1/2"
                />
              </div>
              <div className="relative z-10 mx-auto mb-4">
                <div
                  className="relative z-0 left-[70px] md:left-0 lg:left-6"
                  dangerouslySetInnerHTML={{
                    __html: `
      <svg width="242" height="67" viewBox="0 0 242 67" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#BA8F40" />
            <stop offset="50%" stop-color="#F4DA99" />
            <stop offset="100%" stop-color="#C69347" />
          </linearGradient>
        </defs>
        <path d="M239.497 33.8939L207.961 65.4318H4L35.5698 33.8939L4 2.35596H207.961L239.497 33.8939Z" stroke="url(#goldGradient)" stroke-width="3"/>
      </svg>
    `,
                  }}
                />
                {/* <div
                  className="relative z-0 left-[70px] md:left-0 lg:left-6"
                  dangerouslySetInnerHTML={{
                    __html: `
      <svg width="242" height="67" viewBox="0 0 242 67" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M239.497 33.8939L207.961 65.4318H4L35.5698 33.8939L4 2.35596H207.961L239.497 33.8939Z" stroke="#33315B" stroke-width="3"/>
      </svg>
    `,
                  }}
                /> */}

                <div
                  className="absolute left-1/2 -translate-x-1/2 top-[20px] z-0 opacity-30"
                  dangerouslySetInnerHTML={{
                    __html: `
                      <svg width="136" height="32" viewBox="0 0 136 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M67.9555 0.758301C105.486 0.758301 135.894 7.52133 135.894 15.8938C135.894 24.2491 105.469 31.0292 67.9555 31.0292C30.425 31.0292 7.21871e-06 24.2491 7.21871e-06 15.8938C-0.0171143 7.53845 30.425 0.758301 67.9555 0.758301Z" fill="#000000" opacity="0.1"/>
                      </svg>
                    `,
                  }}
                />
              </div>

              {/* Content */}
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {step.title}
              </h3>
              <p className="text-gray-500">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurWorkingProcess;
