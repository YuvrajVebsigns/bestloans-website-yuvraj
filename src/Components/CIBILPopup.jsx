import { useState, useEffect } from "react";
import SEO from "./SEO";

const CibilPopup = ({ isVisible, onClose }) => {
  const [isOpen, setIsOpen] = useState(isVisible);

  useEffect(() => {
    setIsOpen(isVisible);
  }, [isVisible]);

  if (!isOpen) return null;

  return (
    <div className=" font-helvetica fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]">
      {/* ✅ Add SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />
      <div className="bg-white p-6 rounded-[20px] shadow-lg w-96 relative z-[10000]">
        {/* Close Button */}
        <button
          onClick={() => {
            setIsOpen(false);
            onClose(); // Notify parent component to switch popups
          }}
          className="absolute top-3 right-3 text-gray-600 text-xl font-bold"
        >
          ×
        </button>

        {/* Image */}
        <img
          src="/assets/HomePage/CIBILPopup.jpg"
          alt="Check Your CIBIL Score"
          className="w-full h-auto mb-4"
        />

        {/* Check CIBIL Score Button */}
        <button className="w-full bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-white py-3 transition-all duration-300 hover:opacity-90">
          <a
            href="/know-your-cibil"
            className="w-full h-full font-semibold block text-[#33315B] text-center"
          >
            Check Your CIBIL Score
          </a>
        </button>
      </div>
    </div>
  );
};

export default CibilPopup;
