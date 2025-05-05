import React from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import SEO from "../../Components/SEO";

// Data for cards
const cards = [
  {
    id: 1,
    title: "Digital Process",
    desc: "Apply for a home loan from the comfort of your home with our paperless, end-to-end digital process.",
    image: "/assets/HOME PAGE/1200X800 - DIGITAL PROCESS-01.png",
    url: "/digital-process",
  },
  {
    id: 2,
    title: "Low Interest Rates",
    image: "/assets/HOME PAGE/1200X800 - LOW INTEREST RATE-01.png",
    url: "/low-interest-rates",
  },
  {
    id: 3,
    title: "Instant Approval",
    image: "/assets/HOME PAGE/1200X800 - Instant Approval-01.png",
    url: "/instant-approval",
  },
  {
    id: 4,
    title: "Personalized Guidance",
    image: "/assets/HOME PAGE/1200X800 - Personalized Guidance-01.png",
    url: "/personalized-guidance",
  },
  {
    id: 5,
    title: "Flexible Repayment Plans",
    image: "/assets/HOME PAGE/1200X800 -Flexible Repayment Plans-01.png",
    url: "/flexible-repayment-plans",
  },
];

const HomeCards = () => {
  const navigate = useNavigate(); // React Router

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { delay: 0.2, duration: 0.8 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const buttonVariants = {
    hidden: { x: "-100%" },
    visible: {
      x: "0%",
      transition: { type: "spring", stiffness: 100, duration: 1 },
    },
  };

  return (
    <motion.div
      className="bg-[#f9f9f9] py-16 px-6 sm:px-12 md:px-24 font-helvetica"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      id="home-cards"
    >
      {/* ✅ Add SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />
      <motion.div className="max-w-7xl mx-auto" variants={containerVariants}>
        {/* Heading */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start mb-10">
          <motion.div className="text-left" variants={containerVariants}>
            <p className="text-blue-500 font-semibold tracking-wide uppercase">
              What We’re Offering
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mt-2">
              We Provide Best Services <br className="hidden sm:block" /> For
              Your Home Loan
            </h2>
            <p className="text-gray-500 tracking-wide  mt-3">
              Your dream home deserves the best financing—choose Best Loans for
              a smooth and efficient experience.
            </p>
          </motion.div>
        </div>

        {/* Cards Grid */}
        <motion.div
          className="bg-[#f9f9f9]   font-helvetica"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.8 }} // Trigger when 80% of the element is in view
        >
          <div className="max-w-7xl mx-auto">
            {/* Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
              {/* First 4 Cards: 2 per row on desktop */}
              {cards.slice(0, 4).map((card) => (
                <motion.div
                  key={card.id}
                  className="overflow-hidden bg-gradient-to-r from-[#9DB4FF] to-[#F5F1F1] rounded-[22px] justify-center"
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 1 }}
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-[250px] object-contain"
                  />
                  <div className="p-5">
                    <div className="flex justify-between items-center">
                      <h3 className="text-[26px] text-[#33305B] font-semibold mb-3">
                        {card.title}
                      </h3>
                      <button
                        className="text-white p-2 rounded-full bg-gradient-to-b from-[#33305B] to-[#524CA4] transition duration-300"
                        onClick={() => navigate(card.url)}
                      >
                        <ChevronRight />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* 5th Card: Centered on desktop */}
              <div className="col-span-1 sm:col-span-2 lg:col-span-2 flex justify-center">
                <motion.div
                  key={cards[4].id}
                  className="overflow-hidden bg-gradient-to-r from-[#9DB4FF] to-[#F5F1F1]
 rounded-[22px] w-full sm:w-full lg:w-1/2"
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 1 }}
                >
                  <img
                    src={cards[4].image}
                    alt={cards[4].title}
                    className="w-full h-[250px] object-contain"
                  />
                  <div className="p-5">
                    <div className="flex justify-between items-center">
                      <h3 className="text-[26px] text-[#33305B] font-semibold mb-3">
                        {cards[4].title}
                      </h3>
                      <button
                        className="text-white p-2 rounded-full bg-gradient-to-b from-[#33305B] to-[#524CA4] transition duration-300"
                        onClick={() => navigate(cards[4].url)}
                      >
                        <ChevronRight />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default HomeCards;
