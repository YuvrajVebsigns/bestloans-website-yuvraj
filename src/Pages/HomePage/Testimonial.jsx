// import { ChevronLeft, ChevronRight } from "lucide-react";
// import React, { useRef } from "react";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import Slider from "react-slick";
// import "./Testimonial.css";

// const Testimonial = () => {
//   // Reference to the slider instance
//   const sliderRef = useRef(null);

//   // Testimonial data array
//   const testimonials = [
//     {
//       id: 1,
//       name: "Kenneth S. Fisher",
//       title: "Marketing Manager",
//       text: "Posuere luctus orci. Donec vitae mattis quam, vitae tempor arcu. Aenean non odio porttitor, convallis erat sit amet. Being a survivor now, I realized I was not educated.",
//       image: "/assets/HomePage/Testimonial1.jpg",
//       rating: 5,
//     },
//     {
//       id: 2,
//       name: "Mike Hardson",
//       title: "Managing Director",
//       text: "Quick win code circle back around. So big picture, yet knowledge is power. What about scaling components to a global audience? Design thinking gain traction.",
//       image: "/assets/HomePage/Testimonial2.jpg",
//       rating: 5,
//     },
//     {
//       id: 3,
//       name: "Sarah Johnson",
//       title: "Product Manager",
//       text: "Amazing service and incredible support! Easilon has completely changed the way we approach our projects and manage our workload.",
//       image: "/assets/HomePage/Testimonial3.jpg",
//       rating: 5,
//     },
//     {
//       id: 4,
//       name: "David Brown",
//       title: "Software Engineer",
//       text: "The best service I have ever used. From the initial consultation to the final implementation, everything was seamless and professional.",
//       image: "/assets/HomePage/Testimonial2.jpg",
//       rating: 5,
//     },
//   ];

//   // Slider settings
// const settings = {
//   dots: true,
//   infinite: true,
//   speed: 500,
//   slidesToShow: 2,
//   slidesToScroll: 1,
//   autoplay: true, // Enable autoplay
//   autoplaySpeed: 2000, // Set autoplay speed in milliseconds
//   responsive: [
//     {
//       breakpoint: 768, // For mobile view
//       settings: {
//         slidesToShow: 1,
//       },
//     },
//   ],
// };

//   return (
//     <div className="bg-white py-16 px-4 md:px-8">
//       <div className="max-w-7xl mx-auto text-center">
//         {/* Heading */}
//         <div className="flex items-center justify-between mt-4 mb-8 mx-10">
//           {/* Backwards Button */}
//           <button
//             onClick={() => sliderRef.current?.slickPrev()} // Move to previous slide
//             className="text-[black] bg-gray-300 hover:text-white p-2 rounded-full border-[#40DAEB] hover:bg-[#40DAEB] transition duration-300"
//           >
//             <ChevronLeft />
//           </button>

//           {/* Heading */}
//           <div className="text-center">
//             <p className="text-[#00CDE5] font-medium tracking-wide uppercase">
//               Our Testimonial
//             </p>
//             <h2 className="text-3xl font-bold text-[#1B1B3A] mt-2">
//               Peoples Talk About <br />
//               BestLoans Service
//             </h2>
//           </div>

//           {/* Forward Button */}
//           <button
//             onClick={() => sliderRef.current?.slickNext()} // Move to next slide
//             className="text-[black] bg-gray-300 hover:text-white p-2 rounded-full border-[#40DAEB] hover:bg-[#40DAEB] transition duration-300"
//           >
//             <ChevronRight />
//           </button>
//         </div>

//         {/* Testimonials Section */}
//         <div className="max-w-6xl mx-auto py-5">
//           <Slider ref={sliderRef} {...settings} className="testimonial-slider">
//             {testimonials.map((testimonial) => (
//               <div
//                 key={testimonial.id}
//                 className="bg-[url('/assets/HomePage/Testimonial.png')] bg-cover bg-center p-6 h-[351px] w-full"
//               >
//                 <div className="flex items-center justify-between mb-4">
//                   <div
//                     className="bg-cover bg-center bg-no-repeat w-24 h-24 mt-[-20px] rounded-full border-4 border-white hover:border-[#40DAEB] transition duration-300"
//                     style={{ backgroundImage: `url(${testimonial.image})` }}
//                   ></div>
//                   <div className="flex text-sm mr-8 gap-2">
//                     {Array.from({ length: testimonial.rating }).map(
//                       (_, index) => (
//                         <svg
//                           key={index}
//                           xmlns="http://www.w3.org/2000/svg"
//                           viewBox="0 0 576 512"
//                           className="w-4 h-4"
//                           fill="#40DAEB"
//                         >
//                           <path d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z" />
//                         </svg>
//                       )
//                     )}
//                   </div>
//                 </div>

//                 <p className="text-gray-600 text-2xl mb-4">
//                   {testimonial.text}
//                 </p>
//                 <div className="flex justify-between items-center">
//                   <div className="ml-4 mt-8 text-left">
//                     <h3 className="font-bold text-lg text-[#1B1B3A]">
//                       {testimonial.name}
//                     </h3>
//                     <p className="text-sm text-[#00CDE5]">
//                       {testimonial.title}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </Slider>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Testimonial;

import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useRef } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
// import Slider from "react-slick";
const Slider = React.lazy(() => import("react-slick"));

import "./Testimonial.css";
import SEO from "../../Components/SEO";

const Testimonial = () => {
  const sliderRef = useRef(null);

  const testimonials = [
    {
      id: 1,
      name: "Neha Kapoor",
      title: "Homeowner",
      text: "Best Loans made my home-buying process seamless with great rates and excellent support!",
      image: "/assets/HomePage/Test1.jpg",
      rating: 5,
    },
    {
      id: 2,
      name: "Sneha Agarwal",
      title: "Business Owner",
      text: "Fast approval and expert guidance—Best Loans made securing my home loan effortless.",
      image: "/assets/HomePage/Test2.jpg",
      rating: 5,
    },
    {
      id: 3,
      name: "Ananya Iyer",
      title: "First-Time Buyer",
      text: "Best Loans simplified everything, making my first home purchase stress-free and easy.",
      image: "/assets/HomePage/Test3.jpg",
      rating: 5,
    },
    {
      id: 4,
      name: "Vikram Singh",
      title: "Real Estate Investor",
      text: "Excellent service and quick financing—Best Loans helped grow my real estate portfolio.",
      image: "/assets/HomePage/Test4.jpg",
      rating: 5,
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="bg-white py-16 px-4 md:px-8 font-helvetica">
      {/* ✅ Add SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />
      <div className="max-w-7xl mx-auto text-center">
        <div className="flex items-center justify-between mt-4 mb-8 mx-4 md:mx-10">
          <button
            onClick={() => sliderRef.current?.slickPrev()}
            className="text-[black] bg-gray-300 hover:text-white p-2 rounded-full border-[#40DAEB] hover:bg-[#40DAEB] transition duration-300"
          >
            <ChevronLeft />
          </button>

          <div className="text-center">
            <p className="text-[#00CDE5] font-medium tracking-wide uppercase">
              Our Testimonial
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-[#1B1B3A] mt-2">
              Peoples Talk About <br />
              BestLoans Service
            </h2>
          </div>

          <button
            onClick={() => sliderRef.current?.slickNext()}
            className="text-[black] bg-gray-300 hover:text-white p-2 rounded-full border-[#40DAEB] hover:bg-[#40DAEB] transition duration-300"
          >
            <ChevronRight />
          </button>
        </div>

        <div className="max-w-6xl mx-auto py-5">
          <Slider ref={sliderRef} {...settings} className="testimonial-slider">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-[url('/assets/HomePage/Testimonial.png')] bg-cover bg-center p-6 md:h-[351px] w-full"
              >
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="bg-cover bg-center bg-no-repeat w-16 h-16 md:w-24 md:h-24 mt-[-20px] rounded-full border-4 border-white hover:border-yellow-500 transition duration-300"
                    style={{ backgroundImage: `url(${testimonial.image})` }}
                  ></div>
                  <div className="flex text-sm gap-2 mr-4 md:mr-8">
                    {Array.from({ length: testimonial.rating }).map(
                      (_, index) => (
                        <svg
                          key={index}
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 576 512"
                          className="w-3 h-3 md:w-4 md:h-4 fill-yellow-500"
                        >
                          <path d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z" />
                        </svg>
                      )
                    )}
                  </div>
                </div>

                <p className="text-gray-600 text-base md:text-2xl mb-4">
                  {testimonial.text}
                </p>
                <div className="flex justify-between items-center">
                  <div className="ml-2 md:ml-4 mt-4 md:mt-8 text-left">
                    <h3 className="font-bold text-sm md:text-lg text-[#1B1B3A]">
                      {testimonial.name}
                    </h3>
                    <p className="text-xs md:text-sm text-[#00CDE5]">
                      {testimonial.title}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default Testimonial;
