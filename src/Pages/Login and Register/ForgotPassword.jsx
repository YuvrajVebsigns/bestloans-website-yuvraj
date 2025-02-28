// import { useState } from "react";

// export default function ForgotPasswordModal({ isOpen, setIsOpen, openOTPModal  }) {
//   const [mobile, setMobile] = useState("");
//   const [error, setError] = useState("");

//   const handleSubmit = () => {
//     if (!/^\d{10}$/.test(mobile)) {
//       setError("Enter a valid 10-digit mobile number");
//       return;
//     }
//     setError("");

//     // Open OTP modal and close forgot password modal
//     openOTPModal(mobile);
//   };

//   if (!isOpen) return null; // Hide modal when not open

//   return (
//     <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
//       <div className="bg-white p-6 rounded-lg shadow-lg w-80">
//         <h2 className="text-xl font-semibold mb-4">Forgot Password</h2>
//         <p className="text-gray-600 text-sm mb-2">
//           Enter your mobile number to reset your password.
//         </p>
//         <input
//           type="text"
//           value={mobile}
//           onChange={(e) => setMobile(e.target.value)}
//           className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//           placeholder="Enter mobile number"
//         />
//         {error && <p className="text-red-500 text-sm mt-1">{error}</p>}

//         <div className="mt-4 flex justify-end gap-2">
//           <button
//             onClick={() => setIsOpen(false)}
//             className="px-4 py-2 bg-gray-300 rounded-lg"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={handleSubmit}
//             className="px-4 py-2 w-[150px] bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-[#33315B] font-semibold rounded-lg shadow-md hover:from-[#C69347] hover:via-[#F4DA99] hover:to-[#BA8F40] transition duration-200 ease-in-out transform hover:scale-105"
//           >
//             Submit
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useState } from "react";
import SEO from "../../Components/SEO";

export default function ForgotPasswordModal({ isOpen, setIsOpen, forgotPasswordOTP }) {
  const [mobile, setMobile] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!/^\d{10}$/.test(mobile)) {
      setError("Enter a valid 10-digit mobile number");
      return;
    }
    setError("");

    try {
      await forgotPasswordOTP(mobile); // Call the API
      setIsOpen(false); // Close the Forgot Password modal after API call
    } catch (error) {
      console.error("Forgot Password Error:", error);
    }
  };

  if (!isOpen) return null; // Hide modal when not open

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      {/* ✅ Add SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />
      <div className="bg-white p-6 rounded-lg shadow-lg w-80">
        <h2 className="text-xl font-semibold mb-4">Forgot Password</h2>
        <p className="text-gray-600 text-sm mb-2">
          Enter your mobile number to reset your password.
        </p>
        <input
          type="text"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Enter mobile number"
        />
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}

        <div className="mt-4 flex justify-end gap-2">
          <button
            onClick={() => setIsOpen(false)}
            className="px-4 py-2 bg-gray-300 rounded-lg"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 w-[150px] bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-[#33315B] font-semibold rounded-lg shadow-md hover:from-[#C69347] hover:via-[#F4DA99] hover:to-[#BA8F40] transition duration-200 ease-in-out transform hover:scale-105"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}
