import React from "react";
import { Link, useNavigate } from "react-router-dom";
import SEO from "../../Components/SEO";
import { toast } from "react-toastify";


const ComparisonCharts = () => {
  const navigate = useNavigate(); // Hook for navigation

  const handleApplyLoan = () => {
    const email = localStorage.getItem("applicant_email");
    const jwtToken = localStorage.getItem("jwt_token");
    const publicId = localStorage.getItem("public_id");

    if (email && jwtToken && publicId) {
      navigate("/apply-loan");
    } else {
      toast.warn(
        "Please login or register first before accessing the Apply Loan page."
      );
    }
  };

  return (
    <div className="overflow-x-auto px-4 py-8 md:px-10 lg:p-16 font-helvetica">
      {/* ✅ Add SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />
      <div className="flex justify-center items-center">
        <Link to="/know-your-cibil">
          <img
            src="/assets/HomePage/CreditScore.svg"
            alt="Credit Score"
            className="mb-6 md:mb-10 cursor-pointer w-32 md:w-40 lg:w-auto"
          />
        </Link>
      </div>

      <h2 className="text-lg md:text-2xl font-bold mb-2 md:mb-3 text-[#1B1B3A] text-center md:text-left">
        Competitor Banks Chart for Home Loan Interest Rates in 2025
      </h2>
      <h2 className="text-sm md:text-base font-bold mb-3 text-[#00CDE5] text-center md:text-left">
        How Best Loans Stands Out
      </h2>
      <ul className="list-disc list-inside mb-5 text-gray-700 text-sm md:text-base">
        <li>Lowest interest rate at 7.35%.</li>
        <li>Fully digital and paperless process.</li>
        <li>Personalized support from experienced advisors.</li>
      </ul>

      {/* Table Wrapper for Scrollability on Small Screens */}
      <div className="overflow-x-auto">
        <table className="w-full bg-white border border-gray-300 text-sm md:text-base">
          <thead>
            <tr className="bg-gray-200">
              <th className="border px-2 md:px-4 py-2 text-left">Bank</th>
              <th className="border px-2 md:px-4 py-2 text-left">
                Interest Rate (2025)
              </th>
              <th className="border px-2 md:px-4 py-2 text-left">Features</th>
              <th className="border px-2 md:px-4 py-2 text-center">
                Apply Now
              </th>
            </tr>
          </thead>
          <tbody>
            {[
              {
                bank: "SBI Home Loans",
                rate: "7.35%",
                features: "Large network, reliable services",
                img: "SBISmall.png",
              },
              {
                bank: "HDFC Home Loans",
                rate: "7.90%",
                features: "Flexible repayment plans",
                img: "HDFCSmall.png",
              },
              {
                bank: "ICICI Bank",
                rate: "8.50%",
                features: "Quick approvals, online application",
                img: "ICICISmall.png",
              },
              {
                bank: "Axis Bank",
                rate: "8.55%",
                features: "Attractive balance transfer options",
                img: "AXISSmall.png",
              },
              {
                bank: "Canara Bank",
                rate: "7.40%",
                features: "Attractive balance transfer options",
                img: "CANARASmall.png",
              },
              {
                bank: "Bank Of Baroda",
                rate: "7.45%",
                features: "Attractive balance transfer options",
                img: "Loader/BOB.png",
              },
              // {
              //   bank: "Best Loans",
              //   rate: "7.35%",
              //   features: "Digital process, instant approvals",
              //   img: "Loader/Loader.png",
              //   highlight: true,
              // },
            ].map((item, index) => (
              <tr
                key={index}
                className={item.highlight ? "bg-green-100 font-semibold" : ""}
              >
                <td className="border px-2 md:px-4 py-2 flex items-center gap-2">
                  <img
                    src={`/assets/HomePage/${item.img}`}
                    alt={item.bank}
                    className="h-8 w-8 md:h-12 md:w-12"
                    onError={(e) => (e.target.src = `/assets/${item.img}`)}
                  />{" "}
                  {item.bank}
                </td>
                <td className="border px-2 md:px-4 py-2">{item.rate}</td>
                <td className="border px-2 md:px-4 py-2">{item.features}</td>
                <td className="border px-2 md:px-4 py-2 text-center">
                  <button
                    onClick={handleApplyLoan}
                    className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-[#33315B] px-2 md:px-3 py-1 rounded hover:from-[#C69347] hover:via-[#F4DA99] hover:to-[#BA8F40] transition text-xs md:text-sm"
                  >
                    Apply Now
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-center items-center mt-6 md:mt-10">
        <Link to="/know-your-cibil">
          <img
            src="/assets/HomePage/CreditScore.svg"
            alt="Credit Score"
            className="cursor-pointer w-32 md:w-40 lg:w-auto"
          />
        </Link>
      </div>
    </div>
  );
};

export default ComparisonCharts;
