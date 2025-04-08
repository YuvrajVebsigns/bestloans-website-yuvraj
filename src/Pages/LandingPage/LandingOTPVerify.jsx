import React, { useState, useRef } from "react";
import { authenticateApplicant } from "../../api/api";
import { toast } from "react-toastify";
import SEO from "../../Components/SEO";
import { sendMetaEvent } from "../../../utils/metaEvent";

const LandingOTPVerify = ({
  isOpen,
  closeModal,
  applicantMobile,
  applicantIsdCode,
  onSuccess,
}) => {
  const [otp, setOtp] = useState(Array(6).fill(""));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [resendLoading, setResendLoading] = useState(false);
  const inputRefs = useRef([]);

  const handleChange = (value, index) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value !== "" && index < otp.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && index > 0 && otp[index] === "") {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleVerifyOTP = async () => {
    setLoading(true);
    setError("");

    if (!applicantIsdCode) {
      toast.error("ISD code is missing.");
      setLoading(false);
      return;
    }

    const requestData = {
      otp: otp.join(""),
      applicant_mobile: applicantMobile,
      applicant_isd_code: applicantIsdCode,
    };

    try {
      const response = await authenticateApplicant(
        requestData,
        "/applicant/auth/landing_verify_otp",
        "post"
      );

      if (response.data.success) {
        toast.success("OTP verified successfully!");
        sendMetaEvent("OTP Verified", null, applicantMobile);
        onSuccess(); // Notify parent component about successful verification
        closeModal(); // Close modal on success
      } else {
        // Show userMessage if available, else fallback to default message
        toast.error(
          response.data.userMessage ||
            response.data.message ||
            "OTP verification failed."
        );
      }
    } catch (error) {
      console.error("Error:", error);
      // Handle API errors properly
      if (error.response?.data?.userMessage) {
        toast.error(error.response.data.userMessage);
      } else {
        toast.error("Error connecting to server. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setResendLoading(true);

    try {
      const response = await authenticateApplicant(
        { phone_number: applicantMobile, isd_code: applicantIsdCode },
        "/applicant/auth/landing-resend_otp",
        "post"
      );

      if (response.data.success) {
        toast.success("OTP resent successfully!");
      } else {
        toast.error(response.data.message || "Failed to resend OTP.");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Error connecting to server. Please try again.");
    } finally {
      setResendLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm z-10 p-4">
      <SEO
        title="OTP Verification | BestLoans"
        description="Secure OTP verification process for your home loan application"
        keywords="otp verification, secure verification, loan application"
        canonical="https://bestloans.co.in/verify-otp"
      />

      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-2xl w-full max-w-sm sm:max-w-md md:max-w-lg lg:w-[550px] h-auto transition-transform transform">
        <h2 className="text-xl sm:text-2xl font-semibold text-center text-gray-900 mb-4">
          Verify Your Mobile Number
        </h2>
        <p className="text-center text-gray-600 mb-4 sm:mb-6">
          Please enter the 6-digit OTP sent to {applicantMobile}
        </p>

        <div className="flex justify-center space-x-2 sm:space-x-4 mb-4">
          {otp.map((digit, index) => (
            <input
              key={index}
              type="text"
              maxLength="1"
              value={digit}
              onChange={(e) => handleChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              ref={(el) => (inputRefs.current[index] = el)}
              className="w-10 h-10 sm:w-12 sm:h-12 text-xl sm:text-2xl font-semibold text-gray-800 text-center border-2 border-gray-300 rounded-lg focus:ring-4 focus:ring-blue-400 focus:outline-none transition-all duration-200 transform focus:scale-105"
            />
          ))}
        </div>

        {error && <p className="text-red-500 text-center mb-4">{error}</p>}

        <div className="justify-center mt-4 sm:mt-6 space-y-3 sm:space-y-4">
          <button
            onClick={handleVerifyOTP}
            className={`w-full bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-[#33315B] font-semibold py-3 rounded-lg shadow-md transition duration-200 ease-in-out transform ${
              loading ? "opacity-50 cursor-not-allowed" : "hover:scale-105"
            }`}
            disabled={loading}
          >
            {loading ? "Verifying..." : "Verify OTP"}
          </button>

          <button
            onClick={closeModal}
            className="w-full text-[#33315B] py-2 rounded-lg"
          >
            Close
          </button>
        </div>

        <p className="text-sm text-center text-gray-500 mt-4">
          Didn’t receive the OTP?{" "}
          <button
            onClick={handleResendOTP}
            className="text-blue-500 hover:underline disabled:opacity-50"
            disabled={resendLoading}
          >
            {resendLoading ? "Resending..." : "Resend OTP"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default LandingOTPVerify;
