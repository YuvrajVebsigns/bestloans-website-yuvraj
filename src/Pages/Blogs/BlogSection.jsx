import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../Components/Header";
import Footer from "../../Components/Footer";
import FAQs from "../FAQs/FAQs";
import SEO from "../../Components/SEO";
import blogs from "../../../utils/blogsCards";

const BlogSection = () => {
  const navigate = useNavigate();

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
