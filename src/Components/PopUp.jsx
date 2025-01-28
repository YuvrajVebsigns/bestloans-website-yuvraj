import { useState, useEffect } from "react";

const LoanPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Show popup every 1 minute
    const interval = setInterval(() => {
      setIsOpen(true);
    }, 600000); // 60000 ms = 1 minute

    return () => clearInterval(interval); // Cleanup interval on unmount
  }, []);

  return (
    <>
      {/* Popup */}
      {isOpen && (
        <div className="fixed font-montserrat inset-0  bg-black bg-opacity-50 flex items-center justify-center z-[9999]">
          <div className="bg-white p-6 rounded-[20px] shadow-lg w-96 relative z-[10000]">
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 text-gray-600 text-xl font-bold"
            >
              ×
            </button>

            {/* Image */}
            <img
              src="/assets/HomePage/PopupImage.png"
              alt="Loan Offer"
              className="w-full h-auto  mb-4"
            />

            {/* Apply Loan Button */}
            <button className="w-full bg-[#00CDE5] text-white py-3">
              <a href="/apply-loan" className="w-full h-full block text-white">
                Apply Home Loan
              </a>
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default LoanPopup;
