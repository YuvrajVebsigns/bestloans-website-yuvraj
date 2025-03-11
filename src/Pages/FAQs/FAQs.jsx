// import { ChevronsRight, Search } from "lucide-react";
// import React, { useState } from "react";
// import Header from "../../Components/Header";
// import Footer from "../../Components/Footer";
// import { motion } from "framer-motion";

// const FAQs = () => {
//   const [openIndex, setOpenIndex] = useState(null);
//   const [searchTerm, setSearchTerm] = useState(""); // State for search input

//   const toggleFAQ = (index) => {
//     setOpenIndex(openIndex === index ? null : index);
//   };

//   const faqs = [
//     {
//       question: "Why choose a BestLoans Loan for my home Loan?",
//       answer: `
//         Convenience: You can apply for a home loan from anywhere in the world with an internet connection.
//         Speed: BestLoans loans are processed much faster than traditional home loans. You can often get pre-approved for your home loan in minutes and close on your loan in a few weeks.
//         Choice: Lenders offer a wide variety of loan products and terms to choose from. This means that you can find a loan that is perfect for your individual needs.
//         Competitive rates: BestLoans loans provide multiple options in lenders and ultimately try to reduce your ROI.
//       `,
//     },
//     {
//       question: "How do I get started with my BestLoans Loan Application?",
//       answer: `
//         To get started, simply visit our website and fill out our online application. We will then review your application and contact you to discuss your needs in more detail.

//         We look forward to helping you achieve your homeownership goals!
//       `,
//     },
//     {
//       question:
//         "What are the eligibility requirements for a BestLoans Home Loan?",
//       answer: `
//         Your loan eligibility is determined by your:
//         - Income/ Revenue
//         - Repayment capacity
//         - Existing credit facilities
//         - Any other factors as set by lenders
//       `,
//     },
//     {
//       question:
//         "What documents will I need to provide for a BestLoans Home Loan?",
//       answer: `
//         - KYC Documents
//         - Salary Slip /Form 16/ Financials
//         - Bank Statements of 1 year
//         - Sanction Letters and Loan Account Statements
//         - Property Documents
//       `,
//     },
//     {
//       question: "What are the fees associated with a BestLoans Home Loan?",
//       answer: "We charge very minimal application fees of Rs. 250.",
//     },
//     {
//       question:
//         "How long does it take to get approved for a BestLoans Home Loan?",
//       answer: `
//         The time it takes to get approved for a BestLoans home loan will vary depending on the bank.
//         However, most banks will be able to approve you for a loan from 2 days to a week.
//       `,
//     },
//     {
//       question:
//         "Will I receive a loan if I pay the application fees and receive a soft approval?",
//       answer: `
//         The borrower's data is used to determine the soft approval. After offering an in-principle approval,
//         the preferred lender (as chosen by the borrower) would do extensive due diligence and decide whether
//         to sanction/disburse/reject the application. The ultimate decision will be at the discretion of the lender.
//       `,
//     },
//     {
//       question:
//         "How long will it take for me to receive a final decision and funds?",
//       answer: `
//         A borrower can obtain soft approval in just two days from any location at any time. Following soft approval,
//         the time it takes for loan disbursement is determined by the information and documentation you give on the portal and banks.
//         The more accurate the data, the faster you get your disbursement. In general, after digital approval,
//         the loan should be sanctioned/disbursed within 7-8 working days.
//       `,
//     },
//   ];

//   // Filter the FAQs based on the search term
//   const filteredFAQs = faqs.filter(
//     (faq) =>
//       faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div>
//       <Header style={{ backgroundColor: "#ffffff", color: "black" }} />
//       {/* Hero Section */}
//       <div
//         className="relative font-helvetica bg-cover bg-center bg-no-repeat h-[200px] sm:h-[312px] mt-24 flex items-center justify-center"
//         style={{
//           backgroundImage: `url('/assets/Calculator/CalculatorHeader.jpg')`,
//         }}
//       >
//         <div className="absolute inset-0 bg-[#1B1B3A] bg-opacity-50"></div>
//         <div className="relative z-10 text-center text-white">
//           <h1 className="text-3xl sm:text-5xl font-bold mb-3">Our FAQ's</h1>
//           <p className="text-sm sm:text-base font-semibold">
//             <span className="text-gray-300">Home</span> &gt;&nbsp;
//             <span className="text-[#00CDE5]">Our FAQ's</span>
//           </p>
//         </div>
//       </div>
//       {/* Main Content */}
//       <div className="font-helvetica">
//         {/* Search Section */}
//         <motion.div
//           className="min-h-96 bg-white flex flex-col items-center justify-center px-4 py-8"
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5 }}
//         >
//           <h1 className="text-xl sm:text-2xl md:text-4xl font-bold text-[#1B1B3A] mb-6 sm:mb-11 text-center">
//             Search Your Questions <br /> Queries Here
//           </h1>

//           <div className="relative w-full max-w-lg mb-8">
//             <motion.input
//               type="text"
//               placeholder="Search Here"
//               className="w-full py-2 sm:py-3 px-4 border border-gray-300 text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00CDE5]"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               whileFocus={{ scale: 1.05 }}
//             />
//             <button className="absolute inset-y-0 right-3 flex items-center text-[#00CDE5]">
//               <Search />
//             </button>
//           </div>
//         </motion.div>

//         {/* FAQ Section */}
//         <motion.div
//           className="flex flex-col lg:flex-row items-center lg:items-start bg-gray-50 p-6 sm:p-16 gap-6 lg:gap-12"
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//         >
//           {/* Left Section - Image */}
//           <div className="w-full lg:w-1/2">
//             <img
//               src="/assets/FAQ's/FAQ.jpg"
//               alt="Professional Woman"
//               className="w-full h-auto object-cover"
//             />
//           </div>

//           {/* Right Section - FAQs */}
//           <div className="w-full lg:w-1/2">
//             {filteredFAQs.length > 0 ? (
//               filteredFAQs.map((faq, index) => (
//                 <motion.div
//                   key={index}
//                   className="py-4 bg-white mb-4"
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.4, delay: index * 0.1 }}
//                 >
//                   <div
//                     className="flex items-center cursor-pointer"
//                     onClick={() => toggleFAQ(index)}
//                   >
//                     <span
//                       className={`text-white mr-4 h-[40px] w-[40px] flex items-center justify-center ml-3 text-4xl ${
//                         openIndex === index ? "bg-[#00CDE5]" : "bg-[#2B2B5E]"
//                       }`}
//                     >
//                       {openIndex === index ? "-" : "+"}
//                     </span>
//                     <h2 className="font-medium text-base sm:text-lg">
//                       {faq.question}
//                     </h2>
//                   </div>

//                   <motion.div
//                     className="text-gray-600 mt-2 pt-4 px-4 sm:px-8 overflow-hidden"
//                     initial={{ height: 0, opacity: 0 }}
//                     animate={
//                       openIndex === index
//                         ? { height: "auto", opacity: 1 }
//                         : { height: 0, opacity: 0 }
//                     }
//                     transition={{ duration: 0.3, ease: "easeInOut" }}
//                   >
//                     {faq.answer.trim().includes("-") ? (
//                       <ul className="list-disc list-inside">
//                         {faq.answer
//                           .split("\n")
//                           .filter((line) => line.trim())
//                           .map((line, i) =>
//                             line.trim().startsWith("-") ? (
//                               <li key={i}>{line.replace("-", "").trim()}</li>
//                             ) : (
//                               <p key={i} className="mb-2">
//                                 {line.trim()}
//                               </p>
//                             )
//                           )}
//                       </ul>
//                     ) : (
//                       <p>{faq.answer.trim()}</p>
//                     )}
//                   </motion.div>
//                 </motion.div>
//               ))
//             ) : (
//               <p className="text-gray-600">No results found.</p>
//             )}
//           </div>
//         </motion.div>
//       </div>
//       ;
//       <Footer />
//     </div>
//   );
// };

// export default FAQs;

import { ChevronsRight, Search } from "lucide-react";
import React, { useState, useRef } from "react";
import Header from "../../Components/Header";
import Footer from "../../Components/Footer";
import { motion, useInView } from "framer-motion";
import SEO from "../../Components/SEO";

const FAQs = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [searchTerm, setSearchTerm] = useState(""); // State for search input

  const faqRef = useRef(null);
  const isInView = useInView(faqRef, { once: true, margin: "-100px" });

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "Why choose a BestLoans Loan for my home Loan?",
      answer: `
            Convenience: You can apply for a home loan from anywhere in the world with an internet connection.
            Speed: BestLoans loans are processed much faster than traditional home loans. You can often get pre-approved for your home loan in minutes and close on your loan in a few weeks.
            Choice: Lenders offer a wide variety of loan products and terms to choose from. This means that you can find a loan that is perfect for your individual needs.
            Competitive rates: BestLoans loans provide multiple options in lenders and ultimately try to reduce your ROI.
          `,
    },
    {
      question: "How do I get started with my BestLoans Loan Application?",
      answer: `
            To get started, simply visit our website and fill out our online application. We will then review your application and contact you to discuss your needs in more detail.
      
            We look forward to helping you achieve your homeownership goals!
          `,
    },
    {
      question:
        "What are the eligibility requirements for a BestLoans Home Loan?",
      answer: `
            Your loan eligibility is determined by your:
            - Income/ Revenue
            - Repayment capacity
            - Existing credit facilities
            - Any other factors as set by lenders
          `,
    },
    {
      question:
        "What documents will I need to provide for a BestLoans Home Loan?",
      answer: `
            - KYC Documents
            - Salary Slip /Form 16/ Financials
            - Bank Statements of 1 year
            - Sanction Letters and Loan Account Statements
            - Property Documents
          `,
    },
    {
      question: "What are the fees associated with a BestLoans Home Loan?",
      answer: "We charge very minimal application fees of Rs. 250.",
    },
    {
      question:
        "How long does it take to get approved for a BestLoans Home Loan?",
      answer: `
            The time it takes to get approved for a BestLoans home loan will vary depending on the bank. 
            However, most banks will be able to approve you for a loan from 2 days to a week.
          `,
    },
    {
      question:
        "Will I receive a loan if I pay the application fees and receive a soft approval?",
      answer: `
            The borrower's data is used to determine the soft approval. After offering an in-principle approval, 
            the preferred lender (as chosen by the borrower) would do extensive due diligence and decide whether 
            to sanction/disburse/reject the application. The ultimate decision will be at the discretion of the lender.
          `,
    },
    {
      question:
        "How long will it take for me to receive a final decision and funds?",
      answer: `
            A borrower can obtain soft approval in just two days from any location at any time. Following soft approval, 
            the time it takes for loan disbursement is determined by the information and documentation you give on the portal and banks. 
            The more accurate the data, the faster you get your disbursement. In general, after digital approval, 
            the loan should be sanctioned/disbursed within 7-8 working days.
          `,
    },
  ];

  // Filter the FAQs based on the search term
  const filteredFAQs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="text-[18px]">
      {/* ✅ Add SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />
      {/* <Header style={{ backgroundColor: "#ffffff", color: "black" }} /> */}
      {/* Hero Section */}
      {/* <div
        className="relative font-helvetica bg-cover bg-center bg-no-repeat h-[200px] sm:h-[312px] mt-24 flex items-center justify-center"
        style={{
          backgroundImage: `url('/assets/HomePage/BannerHeader.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-[#1B1B3A] bg-opacity-50"></div>
        <div className="relative z-10 text-center text-white">
          <h1 className="text-3xl sm:text-5xl font-bold mb-3">Our FAQ's</h1>
          <p className="text-sm sm:text-base font-semibold">
            <span className="text-gray-300">Home</span> &gt;&nbsp;
            <span className="text-[#00CDE5]">Our FAQ's</span>
          </p>
        </div>
      </div> */}
      {/* Main Content */}
      <div className="font-helvetica ">
        {/* Search Section */}
        <motion.div
          className="min-h-96 bg-white flex flex-col items-center justify-center px-4 py-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-xl sm:text-2xl md:text-4xl font-bold text-[#1B1B3A] mb-6 sm:mb-11 text-center">
            Search Your Questions <br /> Queries Here
          </h1>

          <div className="relative w-full max-w-lg mb-8">
            <motion.input
              type="text"
              placeholder="Search Here"
              className="w-full py-2 sm:py-3 px-4 border border-gray-300 text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00CDE5]"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              whileFocus={{ scale: 1.05 }}
            />
            <button className="absolute inset-y-0 right-3 flex items-center text-[#00CDE5]">
              <Search />
            </button>
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          className="flex flex-col lg:flex-row items-center lg:items-start bg-gray-50 p-6 sm:p-16 gap-6 lg:gap-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          ref={faqRef}
        >
          {/* Left Section - Image */}
          <div className="w-full lg:w-1/2">
            <img
              src="/assets/blogs and news/f a q on blogs-01.png"
              alt="Professional Woman"
              className="w-full h-[700px] object-contain"
            />
          </div>

          {/* Right Section - FAQs */}
          <div className="w-full lg:w-1/2">
            {filteredFAQs.length > 0 ? (
              filteredFAQs.map((faq, index) => (
                <motion.div
                  key={index}
                  className="py-4 bg-white mb-4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <div
                    className="flex items-center cursor-pointer"
                    onClick={() => toggleFAQ(index)}
                  >
                    <span
                      className={`text-white mr-4 h-[40px] w-[40px] flex items-center justify-center ml-3 text-4xl ${
                        openIndex === index ? "bg-[#00CDE5]" : "bg-[#2B2B5E]"
                      }`}
                    >
                      {openIndex === index ? "-" : "+"}
                    </span>
                    <h2 className="font-medium text-base sm:text-lg">
                      {faq.question}
                    </h2>
                  </div>

                  <motion.div
                    className="text-gray-600 mt-2 pt-4 px-4 sm:px-8 overflow-hidden"
                    initial={{ height: 0, opacity: 0 }}
                    animate={
                      openIndex === index
                        ? { height: "auto", opacity: 1 }
                        : { height: 0, opacity: 0 }
                    }
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    {faq.answer.trim().includes("-") ? (
                      <ul className="list-disc list-inside">
                        {faq.answer
                          .split("\n")
                          .filter((line) => line.trim())
                          .map((line, i) =>
                            line.trim().startsWith("-") ? (
                              <li key={i}>{line.replace("-", "").trim()}</li>
                            ) : (
                              <p key={i} className="mb-2">
                                {line.trim()}
                              </p>
                            )
                          )}
                      </ul>
                    ) : (
                      <p>{faq.answer.trim()}</p>
                    )}
                  </motion.div>
                </motion.div>
              ))
            ) : (
              <p className="text-gray-600">No results found.</p>
            )}
          </div>
        </motion.div>
      </div>
      {/* <Footer /> */}
    </div>
  );
};

export default FAQs;
