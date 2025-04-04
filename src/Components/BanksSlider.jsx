// import React, { useRef } from "react";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// const BanksSlider = () => {
//   const sliderRef = useRef(null);

//   const bankLogos = [
//     "/assets/BankImages/SBI.png",
//     "/assets/BankImages/ICICI.png",
//     "/assets/BankImages/HDFC.png",
//     "/assets/BankImages/Union.png",
//     "/assets/BankImages/CitiBank.png",
//   ];

//   const settings = {
//     dots: false,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 4,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 2000,
//     responsive: [
//       {
//         breakpoint: 1024,
//         settings: {
//           slidesToShow: 3,
//         },
//       },
//       {
//         breakpoint: 768,
//         settings: {
//           slidesToShow: 2,
//         },
//       },
//       {
//         breakpoint: 480,
//         settings: {
//           slidesToShow: 1,
//         },
//       },
//     ],
//   };

//   return (
//     <div className="bg-[#F9F9F9] py-10 font-helvetica">
//       <div className="max-w-7xl mx-auto text-center">
//         <div className="flex items-center justify-center px-4 mb-6">
//           <h2 className="text-xl md:text-2xl font-bold text-[#1B1B3A]">
//             Our Partnered Banks
//           </h2>
//         </div>

//         <Slider ref={sliderRef} {...settings}>
//           {bankLogos.map((logo, index) => (
//             <div key={index} className="flex justify-center items-center">
//               <div className="w-28 h-28 md:w-48 md:h-36 flex items-center justify-center ">
//                 <img
//                   src={logo}
//                   alt={`Bank ${index + 1}`}
//                   className="object-contain w-full h-full"
//                 />
//               </div>
//             </div>
//           ))}
//         </Slider>
//       </div>
//     </div>
//   );
// };

// export default BanksSlider;

import React, { useRef } from "react";
const Slider = React.lazy(() => import("react-slick"));
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import SEO from "./SEO";

const BanksSlider = () => {
  const sliderRef = useRef(null);

  const bankLogos = [
    "/assets/BankImages/SBI.png",
    "/assets/BankImages/ICICI.png",
    "/assets/BankImages/HDFC.png",
    "/assets/BankImages/Union.png",
    "/assets/BankImages/CitiBank.png",
  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4, // Default for desktop
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 768, // Tablet and smaller
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480, // Mobile view
        settings: {
          slidesToShow: 1, // Show one slide at a time
          centerMode: true, // Enable center mode
          centerPadding: "30px", // Add padding to the sides for centering
        },
      },
    ],
  };

  return (
    <div className="bg-[#F9F9F9] py-10 font-helvetica">
      {/* ✅ Add SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />
      <div className="max-w-7xl mx-auto text-center">
        <div className="flex items-center justify-center px-4 mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-[#1B1B3A]">
            Our Partnered Banks
          </h2>
        </div>

        <Slider ref={sliderRef} {...settings}>
          {bankLogos.map((logo, index) => (
            <div key={index} className="flex justify-center items-center">
              <div className="w-28 h-28 md:w-48 md:h-36 flex items-center justify-center mx-auto">
                <img
                  src={logo}
                  alt={`Bank ${index + 1}`}
                  className="object-contain w-full h-full"
                />
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default BanksSlider;
