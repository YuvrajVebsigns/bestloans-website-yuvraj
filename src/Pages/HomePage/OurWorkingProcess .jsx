import React from "react";
import { motion } from "framer-motion";
import SEO from "../../Components/SEO";

// Data for steps
const steps = [
  {
    id: 1,
    title: "Application Submission",
    description:
      "Start your home loan journey by submitting your application with the required documents for initial assessment.",
    image: "/assets/HOME PAGE/step 1-01.jpg",
    step: "Step 01",
  },
  {
    id: 2,
    title: "Review & Verification",
    description:
      "Our team carefully reviews your application, verifies your documents, and assesses your creditworthiness.",
    image: "/assets/HOME PAGE/step 2-01.jpg",
    step: "Step 02",
  },
  {
    id: 3,
    title: "Loan Approval",
    description:
      "Once verified, we process your loan application and provide approval based on eligibility and financial assessment.",
    image: "/assets/HOME PAGE/step 3-01.jpg",
    step: "Step 03",
  },
  {
    id: 4,
    title: "Loan Disbursement",
    description:
      "After approval, the loan amount is disbursed to your account, helping you secure your dream home hassle-free.",
    image: "/assets/HOME PAGE/step4-01.jpg",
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
      {/* ✅ Add SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />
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
          {steps.map((step) => (
            <div key={step.id} className="text-center relative">
              {/* Step Number */}
              <span className="text-sm font-bold text-white bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] px-3 py-1 rounded-full absolute top-10 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                {step.step}
              </span>

              {/* Image */}
              <div className="relative z-20 w-32 h-32 mx-auto mt-10">
                <img
                  src={step.image}
                  alt={step.title}
                  loading="lazy"
                  className="w-full h-full rounded-full object-cover z-20 absolute top-[30px] left-1/2 transform -translate-x-1/2"
                />
              </div>

              {/* SVG Icon */}
              <div className="relative z-10 mx-auto mb-4 flex justify-center">
                <div
                  className="relative z-0"
                  dangerouslySetInnerHTML={{
                    __html: `
              <svg width="200" height="50" viewBox="0 0 200 50" fill="none" xmlns="http://www.w3.org/2000/svg" style="max-width: 100%; height: auto; display: block; margin: auto;">
                <defs>
                  <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#BA8F40" />
                    <stop offset="50%" stop-color="#F4DA99" />
                    <stop offset="100%" stop-color="#C69347" />
                  </linearGradient>
                </defs>
                <path d="M195 25L170 50H5L30 25L5 0H170L195 25Z" stroke="url(#goldGradient)" stroke-width="3"/>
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
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurWorkingProcess;
