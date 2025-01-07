import React from "react";
import CountUp from "react-countup";

const HomeBanner = () => {
  return (
    <div
      className="relative h-[183px] w-full bg-cover bg-center font-montserrat"
      style={{ backgroundImage: "url('/assets/HomePage/BannerNew.png')" }}
    >
      {/* Overlay Text */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-center font-bold w-full px-4">
        {/* Desktop Layout */}
        <div className="hidden md:flex justify-evenly w-full">
          {/* Section 1 */}
          <div className="flex flex-col">
            <p className="text-3xl md:text-5xl">
              <CountUp
                start={0}
                end={8.5}
                duration={2.5}
                suffix="K"
                decimals={1}
              />
            </p>
            <p className="text-lg md:text-base">Happy Customers</p>
          </div>

          {/* Divider */}
          <div className="hidden md:block w-[1px] bg-white opacity-50"></div>

          {/* Section 2 */}
          <div className="flex flex-col">
            <p className="text-3xl md:text-5xl">
              <CountUp
                start={0}
                end={95}
                duration={2.5}
                prefix="$"
                separator=","
                suffix="K"
              />
            </p>
            <p className="text-lg md:text-base">Daily Payments</p>
          </div>

          {/* Divider */}
          <div className="hidden md:block w-[1px] bg-white opacity-50"></div>

          {/* Section 3 */}
          <div className="flex flex-col">
            <p className="text-3xl md:text-5xl">
              <CountUp start={0} end={99} duration={2.5} suffix="%" />
            </p>
            <p className="text-lg md:text-base">We Approve Loans</p>
          </div>

          {/* Divider */}
          <div className="hidden md:block w-[1px] bg-white opacity-50"></div>

          {/* Section 4 */}
          <div className="flex flex-col">
            <p className="text-3xl md:text-5xl">
              <CountUp start={0} end={550} duration={2.5} />
            </p>
            <p className="text-lg md:text-base">Staff Members</p>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden grid grid-cols-2 gap-4 items-center text-sm">
          {/* Section 1 */}
          <div className="flex flex-col">
            <p className="text-2xl font-bold">
              <CountUp
                start={0}
                end={8.5}
                duration={2.5}
                suffix="K"
                decimals={1}
              />
            </p>
            <p>Happy Customers</p>
          </div>

          {/* Section 2 */}
          <div className="flex flex-col">
            <p className="text-2xl font-bold">
              <CountUp
                start={0}
                end={95}
                duration={2.5}
                prefix="$"
                separator=","
                suffix="K"
              />
            </p>
            <p>Daily Payments</p>
          </div>

          {/* Section 3 */}
          <div className="flex flex-col">
            <p className="text-2xl font-bold">
              <CountUp start={0} end={99} duration={2.5} suffix="%" />
            </p>
            <p>We Approve Loans</p>
          </div>

          {/* Section 4 */}
          <div className="flex flex-col">
            <p className="text-2xl font-bold">
              <CountUp start={0} end={550} duration={2.5} />
            </p>
            <p>Staff Members</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeBanner;
