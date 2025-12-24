import React, { useRef, useMemo } from "react";
import CountUp from "react-countup";
import { motion, useInView } from "framer-motion";
import SEO from "../../Components/SEO";

const HomeBanner = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const itemVariants = useMemo(
    () => ({
      hidden: { opacity: 0, y: 50 },
      visible: (custom) => ({
        opacity: 1,
        y: 0,
        transition: { delay: custom * 0.3, duration: 0.6 },
      }),
    }),
    []
  );

  return (
    <div
      ref={ref}
      className="relative h-[183px] w-full bg-cover bg-center font-helvetica"
      style={{ backgroundImage: "url('/assets/HomePage/BannerNew.png')" }}
    >
      {/* ✅ Add SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />

      {/* Overlay Text */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-center font-bold w-full px-4">
        {/* Desktop Layout */}
        <motion.div
          className="hidden md:flex justify-evenly items-center w-full"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {[
            { end: 12, suffix: "Y+", text: "Group Experience" },
            { end: 300, suffix: "Cr+", text: "Housing Value Created" },
            { end: 3000, suffix: "+", text: "Family Benefitted" },
            { end: 10, suffix: "+", text: "Cities Covered" },
          ].map((item, index, array) => (
            <React.Fragment key={index}>
              <motion.div
                className="flex flex-col"
                custom={index}
                variants={itemVariants}
              >
                <p className="text-3xl md:text-5xl">
                  <CountUp
                    start={0}
                    end={item.end}
                    duration={2.5}
                    suffix={item.suffix}
                    preserveValue
                  />
                </p>
                <p className="text-lg md:text-base">{item.text}</p>
              </motion.div>

              {/* Add divider between sections except the last one */}
              {index < array.length - 1 && (
                <div className="w-[1px] h-16 bg-white opacity-50 mx-6"></div>
              )}
            </React.Fragment>
          ))}
        </motion.div>

        {/* Mobile Layout */}
        <div className="md:hidden grid grid-cols-2 gap-4 items-center text-sm">
          {[
            { end: 12, suffix: "Y+", text: "Group Experience" },
            { end: 300, suffix: "Cr+", text: "Housing Value Created" },
            { end: 3000, suffix: "+", text: "Family Benefitted" },
            { end: 10, suffix: "+", text: "Cities Covered" },
          ].map((item, index) => (
            <div className="flex flex-col" key={index}>
              <p className="text-2xl font-bold">
                <CountUp
                  start={0}
                  end={item.end}
                  duration={2.5}
                  suffix={item.suffix}
                  preserveValue
                />
              </p>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeBanner;
