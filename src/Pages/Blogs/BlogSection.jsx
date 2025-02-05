// import React from "react";
// import Header from "../../Components/Header";
// import Footer from "../../Components/Footer";
// import FAQs from "../FAQs/FAQs";

// const BlogSection = () => {
//     const blogs = [
//         {
//           id: 1,
//           category: "Home Loan Insights",
//           title: "How to Choose the Right Home Loan: Tips from Best Loans",
//           description:
//             "Choosing the right home loan can be overwhelming. Here’s a guide to help you make an informed decision based on your needs and financial situation.",
//           image: "/assets/Blog/Blog1.jpg", // Replace with actual image path
//           link: "#",
//         },
//         {
//           id: 2,
//           category: "Loan Planning",
//           title: "Tips for Managing Your Home Loan Repayments Effectively",
//           description:
//             "Managing loan repayments efficiently is key to avoiding financial stress. Here’s how you can plan your repayments and stay on track.",
//           image: "/assets/Blog/Blog2.jpg", // Replace with actual image path
//           link: "#",
//         },
//         {
//           id: 3,
//           category: "Home Loan Rates",
//           title: "How Interest Rates Impact Your Home Loan: What You Need to Know",
//           description:
//             "Understanding how interest rates affect your home loan can save you thousands in the long run. Learn how to secure the best rates.",
//           image: "/assets/Blog/Blog3.jpg", // Replace with actual image path
//           link: "#",
//         },
//         {
//           id: 4,
//           category: "Home Loan FAQs",
//           title: "Top Questions Answered About Home Loans at Best Loans",
//           description:
//             "We’ve compiled answers to the most frequently asked questions about home loans. Get clarity on terms, processes, and eligibility.",
//           image: "/assets/Blog/Blog4.jpg", // Replace with actual image path
//           link: "#",
//         },
//         {
//           id: 5,
//           category: "Loan Products",
//           title: "Best Loans Home Loan Products for First-Time Buyers",
//           description:
//             "If you’re a first-time homebuyer, this guide will help you navigate our best loan products and find the one that suits you the most.",
//           image: "/assets/Blog/Blog5.jpg", // Replace with actual image path
//           link: "#",
//         },
//         {
//           id: 6,
//           category: "Loan Approvals",
//           title: "Quick Home Loan Approvals with Best Loans: How We Do It",
//           description:
//             "At Best Loans, we focus on making home loan approvals fast and easy. Here’s how we streamline the process for you.",
//           image: "/assets/Blog/Blog6.jpg", // Replace with actual image path
//           link: "#",
//         },
//       ];
      

//   return (
//     <div>
//         <Header/>
//       <div className="bg-gray-50 py-10 mt-32">
//         <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 font-helvetica">
//           {blogs.map((blog) => (
//             <div
//               key={blog.id}
//               className="bg-white rounded-lg shadow-md overflow-hidden"
//             >
//               <img
//                 src={blog.image}
//                 alt={blog.title}
//                 className="w-full h-48 object-cover"
//               />
//               <div className="p-4">
//                 <p className="text-transparent bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] bg-clip-text font-medium mb-2">
//                   {blog.category}
//                 </p>
//                 <h3 className="text-lg font-bold text-gray-800 mb-2">
//                   {blog.title}
//                 </h3>
//                 <p className="text-gray-600 text-sm mb-4">{blog.description}</p>
//                 <a
//                   href={blog.link}
//                   className="text-[#33315B] font-medium hover:underline"
//                 >
//                   Read More &gt;
//                 </a>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
      
//       <FAQs/>
//       <Footer/>
//     </div>
//   );
// };

// export default BlogSection;

import React from "react";
import Header from "../../Components/Header";
import Footer from "../../Components/Footer";
import FAQs from "../FAQs/FAQs";

const BlogSection = () => {
  const blogs = [
    {
      id: 1,
      category: "Home Loan Insights",
      title: "How to Choose the Right Home Loan: Tips from Best Loans",
      description:
        "Choosing the right home loan can be overwhelming. Here’s a guide to help you make an informed decision based on your needs and financial situation.",
      image: "/assets/Blog/Blog1.jpg", // Replace with actual image path
      link: "#",
    },
    {
      id: 2,
      category: "Loan Planning",
      title: "Tips for Managing Your Home Loan Repayments Effectively",
      description:
        "Managing loan repayments efficiently is key to avoiding financial stress. Here’s how you can plan your repayments and stay on track.",
      image: "/assets/Blog/Blog2.jpg", // Replace with actual image path
      link: "#",
    },
    {
      id: 3,
      category: "Home Loan Rates",
      title: "How Interest Rates Impact Your Home Loan: What You Need to Know",
      description:
        "Understanding how interest rates affect your home loan can save you thousands in the long run. Learn how to secure the best rates.",
      image: "/assets/Blog/Blog3.jpg", // Replace with actual image path
      link: "#",
    },
    {
      id: 4,
      category: "Home Loan FAQs",
      title: "Top Questions Answered About Home Loans at Best Loans",
      description:
        "We’ve compiled answers to the most frequently asked questions about home loans. Get clarity on terms, processes, and eligibility.",
      image: "/assets/Blog/Blog4.jpg", // Replace with actual image path
      link: "#",
    },
    {
      id: 5,
      category: "Loan Products",
      title: "Best Loans Home Loan Products for First-Time Buyers",
      description:
        "If you’re a first-time homebuyer, this guide will help you navigate our best loan products and find the one that suits you the most.",
      image: "/assets/Blog/Blog5.jpg", // Replace with actual image path
      link: "#",
    },
    {
      id: 6,
      category: "Loan Approvals",
      title: "Quick Home Loan Approvals with Best Loans: How We Do It",
      description:
        "At Best Loans, we focus on making home loan approvals fast and easy. Here’s how we streamline the process for you.",
      image: "/assets/Blog/Blog6.jpg", // Replace with actual image path
      link: "#",
    },
  ];

  return (
    <div className="text-[18px]">
      <Header />
      <div className="bg-gray-50 py-10 mt-32">
        <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 font-helvetica">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <p className="text-transparent bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] bg-clip-text font-medium mb-2">
                  {blog.category}
                </p>
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  {blog.title}
                </h3>
                <p className="text-gray-600 text-base mb-4">{blog.description}</p>
                <a
                  href={blog.link}
                  className="text-[#33315B] font-medium hover:underline"
                >
                  Read More &gt;
                </a>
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
