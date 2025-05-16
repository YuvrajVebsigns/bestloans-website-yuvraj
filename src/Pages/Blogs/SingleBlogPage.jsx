import React from "react";
import { useParams } from "react-router-dom";
import Header from "../../Components/Header";
import Footer from "../../Components/Footer";
import SEO from "../../Components/SEO";
import blogs from "../../../utils/blogs";

const BlogSingle = () => {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id === Number(id));

  if (!blog) {
    return (
      <div>
        <Header />

        <div className="flex items-center justify-center min-h-screen mt-32">
          <p className="text-center text-red-500 text-xl font-semibold">
            Blog not found
          </p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="font-helvetica">
      {/* ✅ Add SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />
      <Header />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10 py-6 sm:py-10 mt-16 sm:mt-24 md:mt-32">
        {/* Blog Title */}
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-5 sm:mb-7">
          {blog.title}
        </h1>

        {/* Blog Image */}
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-48 sm:h-56 md:h-64 object-contain rounded-lg mb-5"
        />

        {/* Blog Content */}
        <div
          className="text-gray-700 text-base sm:text-lg leading-relaxed"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        ></div>

        {/* Newsletter Subscription Section */}
        <div className="mt-6 sm:mt-10 p-4 sm:p-6 bg-gray-100 rounded-lg">
          <p className="text-lg sm:text-xl font-medium text-gray-900">
            Stay Updated with Home Loan Insights
          </p>
          <p className="text-gray-600 text-sm sm:text-base">
            Get expert home loan tips, interest rate updates, and financial
            advice delivered to your inbox.
          </p>

          {/* Email Input & Button */}
          <div className="mt-4 flex flex-col sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-grow p-2 border rounded-t-md sm:rounded-l-md sm:rounded-t-none focus:outline-none"
            />
            <button className="bg-yellow-500 text-white px-4 py-2 rounded-b-md sm:rounded-r-md sm:rounded-b-none font-semibold">
              Subscribe
            </button>
          </div>

          <p className="text-xs text-gray-500 mt-2">
            By subscribing, you agree to receive the latest home loan news,
            offers, and expert guidance in accordance with our privacy policy.
          </p>
        </div>

        <div className="mt-8">
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg sm:text-xl font-bold">MOST POPULAR</h2>
            <a href="#" className="text-blue-500 text-sm sm:text-base">
              See all &rarr;
            </a>
          </div>

          {/* Articles Container */}
          <div className="space-y-6">
            {/* First Article */}
            <div className="flex flex-col sm:flex-col md:flex-row items-start gap-4">
              <img
                src="/assets/Blog/KeyFactors.jpg"
                alt="Home Loan Tips"
                className="w-16 h-16 sm:w-20 sm:h-20 object-cover"
              />
              <div className="flex-1">
                <p className="text-xs text-[blue]">HOME LOAN TIPS</p>
                <h3 className="text-md font-semibold text-black">
                  5 Key Factors to Consider Before Applying for a Home Loan
                </h3>
                <p className="text-sm text-gray-600">
                  From credit scores to interest rates, ensure you make the
                  right choice.
                </p>
                <p className="text-xs text-[#33315B] mt-1">
                  BY BEST LOANS EXPERT
                </p>
              </div>
            </div>

            {/* Second Article */}
            <div className="flex flex-col sm:flex-col md:flex-row items-start gap-4">
              <img
                src="/assets/Blog/InterestRate.jpg"
                alt="Interest Rates Update"
                className="w-16 h-16 sm:w-20 sm:h-20  object-cover"
              />
              <div className="flex-1">
                <p className="text-xs text-[blue]">INTEREST RATE UPDATES</p>
                <h3 className="text-md font-semibold text-black">
                  Home Loan Interest Rates Drop: Is Now the Right Time to Buy?
                </h3>
                <p className="text-sm text-gray-600">
                  Experts weigh in on whether you should lock in a loan now or
                  wait.
                </p>
                <p className="text-xs text-[#33315B] mt-1">
                  BY BEST LOANS TEAM
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default BlogSingle;
