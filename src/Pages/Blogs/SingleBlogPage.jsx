import React from "react";
import { useParams } from "react-router-dom";
import Header from "../../Components/Header";
import Footer from "../../Components/Footer";
import SEO from "../../Components/SEO";

const blogs = [
  {
    id: 1,
    category: "Home Loan Insights",
    title: "How to Choose the Right Home Loan: Tips from Best Loans",
    description:
      "Choosing the right home loan can be overwhelming. Here’s a guide to help you make an informed decision based on your needs and financial situation.",
    image: "/assets/blogs and news/1200x 800 1-01.png",
    content: `
        <p>Choosing the right home loan can be overwhelming, but with the right approach, you can make a well-informed decision that suits your financial situation and long-term goals. Here are some key factors to consider:</p>
        
        <h2 class="text-xl font-semibold mt-4">1. Assess Your Financial Situation</h2>
        <p>Before selecting a home loan, evaluate your income, expenses, savings, and credit score. A strong financial profile can help you secure better interest rates and favorable terms.</p>
  
        <h2 class="text-xl font-semibold mt-4">2. Understand Different Loan Types</h2>
        <p>Home loans come in various forms, such as fixed-rate, floating-rate, and hybrid loans. Fixed-rate loans offer stability, while floating-rate loans may provide cost benefits if interest rates decrease.</p>
  
        <h2 class="text-xl font-semibold mt-4">3. Compare Interest Rates and Fees</h2>
        <p>Interest rates significantly impact your loan cost. Compare rates from different lenders and check for hidden fees, including processing charges, prepayment penalties, and late payment fees.</p>
  
        <h2 class="text-xl font-semibold mt-4">4. Check Loan Eligibility</h2>
        <p>Lenders evaluate factors like age, income, employment type, and creditworthiness to determine loan eligibility. Use online calculators to get an estimate of the loan amount you qualify for.</p>
  
        <h2 class="text-xl font-semibold mt-4">5. Consider Loan Tenure and EMI Affordability</h2>
        <p>Choosing the right loan tenure is crucial. A shorter tenure leads to higher EMIs but lower interest payouts, while a longer tenure offers lower EMIs but increases the total interest paid.</p>
  
        <h2 class="text-xl font-semibold mt-4">6. Evaluate Prepayment and Foreclosure Options</h2>
        <p>Some loans allow partial prepayments or foreclosure without hefty penalties. This flexibility can help you save on interest and close your loan earlier.</p>
  
        <h2 class="text-xl font-semibold mt-4">7. Research Government Schemes</h2>
        <p>Check if you qualify for government-backed schemes like Pradhan Mantri Awas Yojana (PMAY) or other subsidy programs that can reduce your loan burden.</p>
  
        <h2 class="text-xl font-semibold mt-4">8. Read the Fine Print</h2>
        <p>Carefully review the loan agreement to understand terms, conditions, and additional charges before signing. Seek professional advice if needed.</p>
  
        <h2 class="text-xl font-semibold mt-4">Final Thoughts</h2>
        <p>Selecting the right home loan requires thorough research and financial planning. By comparing different options, understanding loan terms, and assessing your repayment capability, you can make a confident decision that aligns with your homeownership goals.</p>
      `,
  },
  // Add the rest of your blogs here...
];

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
