// import React, { useState, useRef } from "react";
// import { authenticateApplicant } from "../../api/api";
// import { toast } from "react-toastify";

// const OTPModal = ({ isOpen, closeModal, applicantMobile, applicantIsdCode, authType }) => {
//   const [otp, setOtp] = useState(Array(6).fill(""));
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const inputRefs = useRef([]);

//   const handleChange = (value, index) => {
//     const newOtp = [...otp];
//     newOtp[index] = value;
//     setOtp(newOtp);

//     // Focus next input
//     if (value !== "" && index < otp.length - 1) {
//       inputRefs.current[index + 1].focus();
//     }
//   };

//   const handleKeyDown = (e, index) => {
//     if (e.key === "Backspace" && index > 0 && otp[index] === "") {
//       inputRefs.current[index - 1].focus();
//     }
//   };

//   const handleVerifyOTP = async () => {
//     setLoading(true);
//     setError("");

//     if (!applicantIsdCode) {
//       toast.error("ISD code is missing.");
//       setLoading(false);
//       return; // Exit early if ISD code is missing
//     }

//     const requestData = {
//       type: authType, // Dynamically set the type: SIGN_IN, SIGN_UP, FORGOT_PASSWORD
//       otp: otp.join(""), // Combine OTP digits
//       applicant_mobile: applicantMobile,
//       applicant_isd_code: applicantIsdCode,
//     };

//     try {
//       const response = await authenticateApplicant(requestData, "/applicant/auth/verify_otp", "post");

//       if (response.data.success) {
//         toast.success("OTP verified successfully!");
//         closeModal(); // Close modal after successful verification
//       } else {
//         toast.error(response.data.message || "OTP verification failed.");
//       }
//     } catch (error) {
//       console.error("Error:", error);
//       toast.error("Error connecting to server. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 flex mt-32 items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm z-10">
//       <div className="bg-white p-8 rounded-2xl shadow-2xl w-[550px] h-[500px] transition-transform transform">
//         <h2 className="text-2xl font-semibold text-center text-gray-900 mb-4">
//           {authType === "SIGN_UP" ? "Register Your Account" : authType === "FORGOT_PASSWORD" ? "Reset Your Password" : "Verify Your Login"}
//         </h2>
//         <p className="text-center text-gray-600 mb-14">
//           Please enter the 6-digit OTP sent to your registered mobile number.
//         </p>

//         <div className="flex justify-center space-x-4 mb-4">
//           {otp.map((digit, index) => (
//             <input
//               key={index}
//               type="text"
//               maxLength="1"
//               value={digit}
//               onChange={(e) => handleChange(e.target.value, index)}
//               onKeyDown={(e) => handleKeyDown(e, index)}
//               ref={(el) => (inputRefs.current[index] = el)}
//               className="w-16 h-16 text-3xl font-semibold text-gray-800 text-center border-2 border-gray-300 rounded-lg focus:ring-4 focus:ring-blue-400 focus:outline-none transition-all duration-200 transform focus:scale-105"
//             />
//           ))}
//         </div>

//         {error && <p className="text-red-500 text-center mb-4">{error}</p>}

//         <div className="justify-center mt-8 space-y-4">
//           <button
//             onClick={handleVerifyOTP}
//             className={`w-full bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-[#33315B] font-semibold py-3 rounded-lg shadow-md transition duration-200 ease-in-out transform ${
//               loading ? "opacity-50 cursor-not-allowed" : "hover:scale-105"
//             }`}
//             disabled={loading}
//           >
//             {loading ? "Verifying..." : authType === "SIGN_UP" ? "Complete Registration" : "Verify OTP"}
//           </button>

//           {/* Close Button */}
//           <button onClick={closeModal} className="w-full text-[#33315B] py-2 rounded-lg">
//             Close
//           </button>
//         </div>

//         <p className="text-sm text-center text-gray-500 mt-4">
//           Didn’t receive the OTP?{" "}
//           <a href="#" className="text-blue-500 hover:underline">
//             Resend OTP
//           </a>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default OTPModal;

import React, { useState, useRef } from "react";
import { authenticateApplicant } from "../../api/api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import SEO from "../../Components/SEO";
import { sendMetaEvent } from "../../../utils/metaEvent";

const OTPModal = ({
  isOpen,
  closeModal,
  applicantMobile,
  applicantIsdCode,
  authType,
  onVerificationSuccess, // New prop
}) => {
  const [otp, setOtp] = useState(Array(6).fill(""));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [resendLoading, setResendLoading] = useState(false);
  const navigate = useNavigate();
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

  // const handleVerifyOTP = async () => {
  //   setLoading(true);
  //   setError("");

  //   if (!applicantIsdCode) {
  //     toast.error("ISD code is missing.");
  //     setLoading(false);
  //     return;
  //   }

  //   if (authType === "FORGOT_PASSWORD" && newPassword.trim() === "") {
  //     toast.error("Please enter a new password.");
  //     setLoading(false);
  //     return;
  //   }

  //   const requestData = {
  //     type: authType,
  //     otp: otp.join(""),
  //     applicant_mobile: applicantMobile,
  //     applicant_isd_code: applicantIsdCode,
  //     ...(authType === "FORGOT_PASSWORD" && { password: newPassword }),
  //   };

  //   try {
  //     const response = await authenticateApplicant(
  //       requestData,
  //       "/applicant/auth/verify_otp",
  //       "post"
  //     );

  //     if (response.data.success) {
  //       toast.success("OTP verified successfully!");

  //       // ✅ Send Meta CAPI event after successful OTP verification
  //       sendMetaEvent("OTP Verified", null, applicantMobile);

  //       if (authType === "SIGN_UP" && onVerificationSuccess) {
  //         onVerificationSuccess(); // Trigger parent callback to switch to login
  //       } else {
  //         closeModal(); // Close modal for other auth types
  //       }

  //       // Store only when authType is "SIGN_IN"
  //       if (authType === "SIGN_IN") {
  //         const publicId = response.data.payload.applicant.user.public_id;
  //         const jwtToken = response.data.payload.applicant.jwt_token;
  //         const refreshToken = response.data.payload.applicant.refreshToken;

  //         if (!localStorage.getItem("public_id")) {
  //           localStorage.setItem("public_id", publicId);
  //         }
  //         if (!localStorage.getItem("jwt_token")) {
  //           localStorage.setItem("jwt_token", jwtToken);
  //         }
  //         if (!localStorage.getItem("refresh_token")) {
  //           localStorage.setItem("refresh_token", refreshToken);
  //         }

  //         // Schedule session expiration warning and logout
  //         const sessionTimeout = 1800000; // 30 minutes in milliseconds
  //         const warningTimeout = sessionTimeout - 60000; // 1 min before expiry

  //         setTimeout(() => {
  //           toast.warn(
  //             "Your session is about to expire in 1 minute. Please save your work and re-login."
  //           );
  //         }, warningTimeout);

  //         setTimeout(() => {
  //           toast.error("Session expired! Please log in again.", {
  //             autoClose: false, // Disable auto-close
  //             closeButton: true, // Add a close button
  //           });
  //           localStorage.removeItem("jwt_token");
  //           localStorage.removeItem("refresh_token");
  //           window.location.reload(); // Refresh to force re-login
  //         }, sessionTimeout);
  //         navigate("/"); // Redirect to home page
  //       }

  //       closeModal();
  //     } else {
  //       toast.error(response.data.message || "OTP verification failed.");
  //     }
  //   } catch (error) {
  //     console.error("Error:", error);
  //     toast.error("Error connecting to server. Please try again.");
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const handleVerifyOTP = async () => {
    setLoading(true);
    setError("");

    if (!applicantIsdCode) {
      toast.error("ISD code is missing.");
      setLoading(false);
      return;
    }

    if (authType === "FORGOT_PASSWORD" && newPassword.trim() === "") {
      toast.error("Please enter a new password.");
      setLoading(false);
      return;
    }

    const requestData = {
      type: authType,
      otp: otp.join(""),
      applicant_mobile: applicantMobile,
      applicant_isd_code: applicantIsdCode,
      ...(authType === "FORGOT_PASSWORD" && { password: newPassword }),
    };

    try {
      const response = await authenticateApplicant(
        requestData,
        "/applicant/auth/verify_otp",
        "post"
      );

      if (response.data.success) {
        toast.success("OTP verified successfully!");

        // ✅ Send Meta CAPI event after successful OTP verification
        sendMetaEvent("OTP Verified", null, applicantMobile);

        if (authType === "SIGN_UP" && onVerificationSuccess) {
          onVerificationSuccess(); // Trigger parent callback to switch to login
        } else {
          closeModal(); // Close modal for other auth types
        }

        // Store tokens only when authType is "SIGN_IN"
        if (authType === "SIGN_IN") {
          const { user, jwt_token, refreshToken } =
            response.data.payload.applicant;

          localStorage.setItem("public_id", user.public_id);
          localStorage.setItem("jwt_token", jwt_token);
          localStorage.setItem("refresh_token", refreshToken);

          navigate("/"); // Redirect to home page
        }

        closeModal();
      } else {
        toast.error(response.data.message || "OTP verification failed.");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Error connecting to server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setResendLoading(true);

    try {
      const response = await authenticateApplicant(
        {
          applicant_mobile: applicantMobile,
          applicant_isd_code: applicantIsdCode,
        },
        "/applicant/auth/resend_otp", // Make sure this is the correct endpoint
        "post"
      );

      if (response.data.success) {
        toast.success("OTP resent successfully!");
      } else {
        toast.error(
          response.data.userMessage ||
            response.data.message ||
            "Failed to resend OTP."
        );
      }
    } catch (error) {
      console.error("Error:", error);
      const errorMessage =
        error.response?.data?.userMessage ||
        "Error connecting to server. Please try again.";
      toast.error(errorMessage);
    } finally {
      setResendLoading(false);
    }
  };

  if (!isOpen) return null;

  // return (
  //   <div className="fixed inset-0 flex mt-32 items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm z-10">
  //     {/* ✅ Add SEO Component */}
  //     <SEO
  //       title="Best Home Loans in India - Compare & Apply Online | BestLoans"
  //       description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
  //       keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
  //       canonical="https://bestloans.co.in/"
  //     />
  //     <div className="bg-white p-8 rounded-2xl shadow-2xl w-[550px] h-auto transition-transform transform">
  //       <h2 className="text-2xl font-semibold text-center text-gray-900 mb-4">
  //         {authType === "SIGN_UP"
  //           ? "Register Your Account"
  //           : authType === "FORGOT_PASSWORD"
  //           ? "Reset Your Password"
  //           : "Verify Your Login"}
  //       </h2>
  //       <p className="text-center text-gray-600 mb-6">
  //         Please enter the 6-digit OTP sent to your registered mobile number.
  //       </p>

  //       <div className="flex justify-center space-x-4 mb-4">
  //         {otp.map((digit, index) => (
  //           <input
  //             key={index}
  //             type="text"
  //             maxLength="1"
  //             value={digit}
  //             onChange={(e) => handleChange(e.target.value, index)}
  //             onKeyDown={(e) => handleKeyDown(e, index)}
  //             ref={(el) => (inputRefs.current[index] = el)}
  //             className="w-12 h-12 text-2xl font-semibold text-gray-800 text-center border-2 border-gray-300 rounded-lg focus:ring-4 focus:ring-blue-400 focus:outline-none transition-all duration-200 transform focus:scale-105"
  //           />
  //         ))}
  //       </div>

  //       {authType === "FORGOT_PASSWORD" && (
  //         <input
  //           type="password"
  //           placeholder="Enter New Password"
  //           value={newPassword}
  //           onChange={(e) => setNewPassword(e.target.value)}
  //           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none mb-4"
  //         />
  //       )}

  //       {error && <p className="text-red-500 text-center mb-4">{error}</p>}

  //       <div className="justify-center mt-6 space-y-4">
  //         <button
  //           onClick={handleVerifyOTP}
  //           className={`w-full bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-[#33315B] font-semibold py-3 rounded-lg shadow-md transition duration-200 ease-in-out transform ${
  //             loading ? "opacity-50 cursor-not-allowed" : "hover:scale-105"
  //           }`}
  //           disabled={loading}
  //         >
  //           {loading
  //             ? "Verifying..."
  //             : authType === "SIGN_UP"
  //             ? "Complete Registration"
  //             : "Verify OTP"}
  //         </button>

  //         <button
  //           onClick={closeModal}
  //           className="w-full text-[#33315B] py-2 rounded-lg"
  //         >
  //           Close
  //         </button>
  //       </div>

  //       <p className="text-sm text-center text-gray-500 mt-4">
  //         Didn’t receive the OTP?{" "}
  //         <a href="#" className="text-blue-500 hover:underline">
  //           Resend OTP
  //         </a>
  //       </p>
  //     </div>
  //   </div>
  // );
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm z-10 p-4">
      {/* ✅ Add SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />

      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-2xl w-full max-w-sm sm:max-w-md md:max-w-lg lg:w-[550px] h-auto transition-transform transform">
        <h2 className="text-xl sm:text-2xl font-semibold text-center text-gray-900 mb-4">
          {authType === "SIGN_UP"
            ? "Register Your Account"
            : authType === "FORGOT_PASSWORD"
            ? "Reset Your Password"
            : "Verify Your Login"}
        </h2>
        <p className="text-center text-gray-600 mb-4 sm:mb-6">
          Please enter the 6-digit OTP sent to your registered mobile number.
        </p>

        {/* ✅ OTP Inputs - Now responsive */}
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

        {authType === "FORGOT_PASSWORD" && (
          <input
            type="password"
            placeholder="Enter New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full px-4 py-3 sm:py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none mb-4"
          />
        )}

        {error && <p className="text-red-500 text-center mb-4">{error}</p>}

        {/* ✅ Buttons - Full Width & Mobile Friendly */}
        <div className="justify-center mt-4 sm:mt-6 space-y-3 sm:space-y-4">
          <button
            onClick={handleVerifyOTP}
            className={`w-full bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-[#33315B] font-semibold py-3 rounded-lg shadow-md transition duration-200 ease-in-out transform ${
              loading ? "opacity-50 cursor-not-allowed" : "hover:scale-105"
            }`}
            disabled={loading}
          >
            {loading
              ? "Verifying..."
              : authType === "SIGN_UP"
              ? "Complete Registration"
              : "Verify OTP"}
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
          <a
            href="#"
            className={`text-blue-500 hover:underline ${
              resendLoading ? "opacity-50 pointer-events-none" : ""
            }`}
            onClick={(e) => {
              e.preventDefault();
              if (!resendLoading) handleResendOTP();
            }}
          >
            {resendLoading ? "Sending OTP..." : "Resend OTP"}
          </a>
        </p>
      </div>
    </div>
  );
};

export default OTPModal;
