

// import React from "react";
// import Header from "../../Components/Header";
// import Footer from "../../Components/Footer";
// import FAQs from "../FAQs/FAQs";

// const BlogSection = () => {
//   const blogs = [
//     {
//       id: 1,
//       category: "Home Loan Insights",
//       title: "How to Choose the Right Home Loan: Tips from Best Loans",
//       description:
//         "Choosing the right home loan can be overwhelming. Here’s a guide to help you make an informed decision based on your needs and financial situation.",
//       image: "/assets/Blog/Blog1.jpg", // Replace with actual image path
//       link: "#",
//     },
//     {
//       id: 2,
//       category: "Loan Planning",
//       title: "Tips for Managing Your Home Loan Repayments Effectively",
//       description:
//         "Managing loan repayments efficiently is key to avoiding financial stress. Here’s how you can plan your repayments and stay on track.",
//       image: "/assets/Blog/Blog2.jpg", // Replace with actual image path
//       link: "#",
//     },
//     {
//       id: 3,
//       category: "Home Loan Rates",
//       title: "How Interest Rates Impact Your Home Loan: What You Need to Know",
//       description:
//         "Understanding how interest rates affect your home loan can save you thousands in the long run. Learn how to secure the best rates.",
//       image: "/assets/Blog/Blog3.jpg", // Replace with actual image path
//       link: "#",
//     },
//     {
//       id: 4,
//       category: "Home Loan FAQs",
//       title: "Top Questions Answered About Home Loans at Best Loans",
//       description:
//         "We’ve compiled answers to the most frequently asked questions about home loans. Get clarity on terms, processes, and eligibility.",
//       image: "/assets/Blog/Blog4.jpg", // Replace with actual image path
//       link: "#",
//     },
//     {
//       id: 5,
//       category: "Loan Products",
//       title: "Best Loans Home Loan Products for First-Time Buyers",
//       description:
//         "If you’re a first-time homebuyer, this guide will help you navigate our best loan products and find the one that suits you the most.",
//       image: "/assets/Blog/Blog5.jpg", // Replace with actual image path
//       link: "#",
//     },
//     {
//       id: 6,
//       category: "Loan Approvals",
//       title: "Quick Home Loan Approvals with Best Loans: How We Do It",
//       description:
//         "At Best Loans, we focus on making home loan approvals fast and easy. Here’s how we streamline the process for you.",
//       image: "/assets/Blog/Blog6.jpg", // Replace with actual image path
//       link: "#",
//     },
//   ];

//   return (
//     <div className="text-[18px]">
//       <Header />
//       <div className="bg-gray-50 py-10 mt-32 px-4 sm:px-6 md:px-10">
//         <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 font-helvetica">
//           {blogs.map((blog) => (
//             <div
//               key={blog.id}
//               className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-105"
//             >
//               <img
//                 src={blog.image}
//                 alt={blog.title}
//                 className="w-full h-40 sm:h-48 md:h-56 object-cover"
//               />
//               <div className="p-4 sm:p-5 md:p-6">
//                 <p className="text-transparent bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] bg-clip-text font-medium text-sm sm:text-base md:text-lg mb-2">
//                   {blog.category}
//                 </p>
//                 <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-800 mb-2">
//                   {blog.title}
//                 </h3>
//                 <p className="text-gray-600 text-sm sm:text-base md:text-lg mb-4">
//                   {blog.description}
//                 </p>
//                 <a
//                   href={blog.link}
//                   className="text-[#33315B] font-medium text-sm sm:text-base hover:underline"
//                 >
//                   Read More &gt;
//                 </a>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       <FAQs />
//       <Footer />
//     </div>
//   );
// };

// export default BlogSection;

import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../Components/Header";
import Footer from "../../Components/Footer";
import FAQs from "../FAQs/FAQs";
import SEO from "../../Components/SEO";

const BlogSection = () => {
  const navigate = useNavigate();

  const blogs = [
    {
      id: 1,
      category: "Home Loan Insights",
      title: "How to Choose the Right Home Loan: Tips from Best Loans",
      description:
        "Choosing the right home loan can be overwhelming. Here’s a guide to help you make an informed decision based on your needs and financial situation.",
      image: "/assets/blogs and news/1200x 800 1-01.png",
    },
    {
      id: 2,
      category: "Loan Planning",
      title: "Tips for Managing Your Home Loan Repayments Effectively",
      description:
        "Managing loan repayments efficiently is key to avoiding financial stress. Here’s how you can plan your repayments and stay on track.",
      image: "/assets/blogs and news/1200x 800 2-01.png",
    },
    {
      id: 3,
      category: "Home Loan Rates",
      title: "How Interest Rates Impact Your Home Loan: What You Need to Know",
      description:
        "Understanding how interest rates affect your home loan can save you thousands in the long run. Learn how to secure the best rates.",
      image: "/assets/blogs and news/1200x 800 3-01.png",
    },
    {
      id: 4,
      category: "Home Loan FAQs",
      title: "Top Questions Answered About Home Loans at Best Loans",
      description:
        "We’ve compiled answers to the most frequently asked questions about home loans. Get clarity on terms, processes, and eligibility.",
      image: "/assets/blogs and news/1200x 800 4-01.png",
    },
    {
      id: 5,
      category: "Loan Products",
      title: "Best Loans Home Loan Products for First-Time Buyers",
      description:
        "If you’re a first-time homebuyer, this guide will help you navigate our best loan products and find the one that suits you the most.",
      image: "/assets/blogs and news/1200x 800 5-01.png",
    },
    {
      id: 6,
      category: "Loan Approvals",
      title: "Quick Home Loan Approvals with Best Loans: How We Do It",
      description:
        "At Best Loans, we focus on making home loan approvals fast and easy. Here’s how we streamline the process for you.",
      image: "/assets/blogs and news/1200x 800 6-01.png",
    },
  ];

  return (
    <div className="text-[18px]">
      {/* ✅ Add SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />
      <Header />
      <div className="bg-gray-50 py-10 mt-32 px-4 sm:px-6 md:px-10">
        <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 font-helvetica">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-105 cursor-pointer"
              onClick={() => navigate(`/blogs-single/${blog.id}`)}
            >
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-40 sm:h-48 md:h-56 object-contain"
              />
              <div className="p-4 sm:p-5 md:p-6">
                <p className="text-transparent bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] bg-clip-text font-medium text-sm sm:text-base md:text-lg mb-2">
                  {blog.category}
                </p>
                <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-800 mb-2">
                  {blog.title}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base md:text-lg mb-4">
                  {blog.description}
                </p>
                <button
                  className="text-[#33315B] font-medium text-sm sm:text-base hover:underline"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/blogs-single/${blog.id}`);
                  }}
                >
                  Read More &gt;
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <FAQs />
      <Footer />
    </div>
  );
};

export default BlogSection;
