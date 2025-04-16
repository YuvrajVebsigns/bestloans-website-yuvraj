import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../Components/Header";
import Footer from "../../Components/Footer";
import { authenticateApplicant } from "../../api/api";
import { toast } from "react-toastify"; // Import toast
import OTPModal from "./OTPVerification";
import ForgotPasswordModal from "./ForgotPassword";
import SEO from "../../Components/SEO";
import { sendMetaEvent } from "../../../utils/metaEvent";

const Login = () => {
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false); // State for tab toggle
  const [loginMethod, setLoginMethod] = useState("email"); // "email" or "mobile"
  const [formData, setFormData] = useState({
    applicant_email: "",
    applicant_mobile: "",
    applicant_isd_code: "+91",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false); // State for OTP Modal
  const [showPassword, setShowPassword] = useState(false);
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);

  // const [isModalOpen, setIsModalOpen] = useState(false);
  const [applicantMobile, setApplicantMobile] = useState("");

  const [authType, setAuthType] = useState("SIGN_IN"); // Default to Sign In
  const [isModalOpenForgetPassword, setIsModalOpenForgetPassword] =
    useState(false);

  // // Example: Set type when user clicks "Register"
  // const handleRegister = () => {
  //   setAuthType("SIGN_UP");
  //   setIsModalOpen(true);
  // };

  // // Example: Set type when user clicks "Forgot Password"
  // const handleForgotPassword = () => {
  //   setAuthType("FORGOT_PASSWORD");
  //   setIsModalOpen(true);
  // };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const openOTPModal = (mobile) => {
    setApplicantMobile(mobile); // Store the mobile number
    setIsModalOpenForgetPassword(false); // Close Forgot Password Modal
    setIsModalOpen(true); // Open OTP Modal
  };

  const handleVerificationSuccess = () => {
    setIsModalOpen(false);
    setIsRegister(false); // Switch to login section
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setLoading(true);

  //   console.log("Form Data Before Submission:", formData); // Debugging log

  //   const requestData = {
  //     ...formData,
  //     isd_code: "+91", // Ensure it's included in the request data
  //   };

  //   try {
  //     const response = await authenticateApplicant(
  //       requestData,
  //       "/applicant/auth/sign_up",
  //       "post"
  //     );

  //     console.log("Response Data:", response); // Log the response for debugging

  //     if (response.data.success) {
  //       toast.success("OTP sent successfully!");
  //       setAuthType("SIGN_UP"); // ✅ Set type before opening modal
  //       setIsModalOpen(true);
  //     } else {
  //       toast.error(response.data.message || "Something went wrong.");
  //     }
  //   } catch (error) {
  //     console.error("Error:", error);
  //     toast.error("Error connecting to server. Please try again.");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    console.log("Form Data Before Submission:", formData); // Debugging log

    const requestData = {
      ...formData,
      isd_code: "+91", // Ensure it's included in the request data
    };

    try {
      const response = await authenticateApplicant(
        requestData,
        "/applicant/auth/sign_up",
        "post"
      );

      console.log("Response Data:", response); // Log the response for debugging

      if (response.data.success) {
        toast.success("OTP sent successfully!");
        setAuthType("SIGN_UP"); // ✅ Set type before opening modal
        setIsModalOpen(true);

        // ✅ Send Meta CAPI event after successful sign-up
        sendMetaEvent(
          "User Signup",
          formData.applicant_email,
          formData.applicant_mobile
        );
        // Save email and mobile in localStorage
        localStorage.setItem("applicant_email", formData.applicant_email);
        localStorage.setItem("applicant_mobile", formData.applicant_mobile);
      } else {
        toast.error(response.data.message || "Something went wrong.");
      }
    } catch (error) {
      console.error("Login Error:", error);

      const errorMessage =
        error.response?.data?.userMessage ||
        "Error connecting to server. Please try again.";

      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // const handleOTPLogin = async (e) => {
  //   e.preventDefault();
  //   if (loginMethod !== "mobile") return; // Only allow OTP login when mobile is active
  //   setLoading(true);

  //   const requestData = {
  //     type: "OTP",
  //     applicant_mobile: formData.applicant_mobile,
  //     applicant_isd_code: formData.applicant_isd_code,
  //   };

  //   try {
  //     const response = await authenticateApplicant(
  //       requestData,
  //       "/applicant/auth/sign_in/otp",
  //       "post"
  //     );

  //     console.log("OTP Response:", response);
  //     if (response.data.success) {
  //       toast.success("OTP sent successfully!");
  //       setAuthType("SIGN_IN"); // ✅ Set type before opening modal
  //       setIsModalOpen(true);

  //     } else {
  //       toast.error(response.data.message || "Failed to send OTP.");
  //     }
  //   } catch (error) {
  //     console.error("Error:", error);
  //     toast.error("Error sending OTP. Please try again.");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleOTPLogin = async (e) => {
    e.preventDefault();
    if (loginMethod !== "mobile") return; // Only allow OTP login when mobile is active
    setLoading(true);

    const requestData = {
      type: "OTP",
      applicant_mobile: formData.applicant_mobile,
      applicant_isd_code: formData.applicant_isd_code,
    };

    try {
      const response = await authenticateApplicant(
        requestData,
        "/applicant/auth/sign_in/otp",
        "post"
      );

      console.log("OTP Response:", response);
      if (response.data.success) {
        toast.success("OTP sent successfully!");
        setAuthType("SIGN_IN"); // ✅ Set type before opening modal
        setIsModalOpen(true);

        // ✅ Send Meta CAPI event after successful OTP request
        sendMetaEvent("OTP Requested", null, formData.applicant_mobile);
        localStorage.setItem("applicant_mobile", formData.applicant_mobile);
      } else {
        toast.error(response.data.message || "Failed to send OTP.");
      }
    } catch (error) {
      console.error("Login Error:", error);

      const errorMessage =
        error.response?.data?.userMessage ||
        "Error connecting to server. Please try again.";

      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // const handlePasswordLogin = async (e) => {
  //   e.preventDefault();
  //   setLoading(true);

  //   const requestData = {
  //     type: "PASSWORD",
  //     applicant_email: formData.applicant_email,
  //     password: formData.password,
  //   };

  //   try {
  //     const response = await authenticateApplicant(
  //       requestData,
  //       "/applicant/auth/sign_in",
  //       "post"
  //     );

  //     console.log("Login Response:", response); // Debugging

  //     if (response.data.success) {
  //       toast.success("Login successful!");

  //       const publicId = response.data.payload.applicant.user.public_id;
  //       const jwtToken = response.data.payload.applicant.jwt_token;
  //       const refreshToken = response.data.payload.applicant.refreshToken;

  //       // Store authentication tokens
  //       if (!localStorage.getItem("public_id")) {
  //         localStorage.setItem("public_id", publicId);
  //       }
  //       if (!localStorage.getItem("jwt_token")) {
  //         localStorage.setItem("jwt_token", jwtToken);
  //       }
  //       if (!localStorage.getItem("refresh_token")) {
  //         localStorage.setItem("refresh_token", refreshToken);
  //       }

  //       // Schedule session expiration warning and logout
  //       const sessionTimeout = 1800000; // 30 minutes in milliseconds
  //       const warningTimeout = sessionTimeout - 60000; // 1 min before expiry

  //       setTimeout(() => {
  //         toast.warn(
  //           "Your session is about to expire in 1 minute. Please save your work and re-login."
  //         );
  //       }, warningTimeout);

  //       setTimeout(() => {
  //         toast.error("Session expired! Please log in again.", {
  //           autoClose: false, // Disable auto-close
  //           closeButton: true, // Add a close button
  //         });
  //         localStorage.removeItem("jwt_token");
  //         localStorage.removeItem("refresh_token");
  //         window.location.reload(); // Refresh to force re-login
  //       }, sessionTimeout);
  //       navigate("/"); // Redirect to home page

  //       // ✅ Send Meta CAPI event after successful login
  //       sendMetaEvent("Password Login", formData.applicant_email, null);
  //       localStorage.setItem("applicant_email", formData.applicant_email);
  //     } else {
  //       toast.error(response.data.message || "Invalid credentials.");
  //     }
  //   } catch (error) {
  //     console.error("Login Error:", error);
  //     toast.error("Error connecting to server. Please try again.");
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const handlePasswordLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    const requestData = {
      type: "PASSWORD",
      applicant_email: formData.applicant_email,
      password: formData.password,
    };

    try {
      const response = await authenticateApplicant(
        requestData,
        "/applicant/auth/sign_in",
        "post"
      );

      console.log("Login Response:", response); // Debugging

      if (response.data.success) {
        toast.success("Login successful!");

        const { user, jwt_token, refreshToken } =
          response.data.payload.applicant;

        // Store authentication tokens securely
        localStorage.setItem("public_id", user.public_id);
        localStorage.setItem("jwt_token", jwt_token);
        localStorage.setItem("refresh_token", refreshToken);
        localStorage.setItem("applicant_email", formData.applicant_email);

        navigate("/"); // Redirect to home page

        // ✅ Send Meta CAPI event after successful login
        sendMetaEvent("Password Login", formData.applicant_email, null);
      } else {
        toast.error(response.data.message || "Invalid credentials.");
      }
    } catch (error) {
      console.error("Login Error:", error);

      const errorMessage =
        error.response?.data?.userMessage ||
        "Error connecting to server. Please try again.";

      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const forgotPasswordOTP = async (mobile) => {
    if (!/^[0-9]{10}$/.test(mobile)) {
      toast.error("Enter a valid 10-digit mobile number");
      return;
    }
    setLoading(true);

    const requestData = {
      applicant_mobile: mobile,
      applicant_isd_code: "+91",
    };

    try {
      const response = await authenticateApplicant(
        requestData,
        "/applicant/auth/forgot_password",
        "post"
      );

      if (response.data.success) {
        toast.success("OTP sent successfully!");
        setAuthType("FORGOT_PASSWORD"); // ✅ Set type before opening modal
        setApplicantMobile(mobile);
        setIsModalOpen(true);

        // ✅ Send Meta CAPI event after successful OTP request
        sendMetaEvent("Forgot Password OTP Requested", null, mobile);
      } else {
        toast.error(response.data.message || "Failed to send OTP.");
      }
    } catch (error) {
      console.error("Forget Password Error:", error);

      const errorMessage =
        error.response?.data?.details ||
        "Error connecting to server. Please try again.";

      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-helvetica text-[18px]">
      {/* ✅ Add SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />
      <Header style={{ backgroundColor: "#ffffff", color: "black" }} />

      {/* Login/Register Section */}
      <div
        className="flex items-center justify-center min-h-screen mt-32 bg-gray-100 p-4"
        style={{
          backgroundImage: "url('/assets/HomePage/WhyChooseBG.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="flex flex-col lg:flex-row bg-white shadow-lg rounded-lg overflow-hidden w-full max-w-sm sm:max-w-lg md:max-w-3xl lg:max-w-4xl">
          {/* Left Side: Image Section (Hidden on Mobile) */}
          <div className="hidden lg:block lg:w-1/2 bg-white">
            <img
              src="/assets/log in/Untitled-1-01.png" // Replace with the correct image path
              alt="Login Illustration"
              className="object-cover h-full w-full"
            />
          </div>

          {/* Right Side: Form Section */}
          <div className="w-full lg:w-1/2 p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2 text-center">
              {isRegister ? "Create an Account" : "Welcome Back"}
            </h2>
            <p className="text-gray-600 mb-6 text-center">
              {isRegister
                ? "Sign up to get started"
                : "Sign in to your account"}
            </p>

            {/* Tabs for Login/Register */}
            <div className="flex mb-6">
              <button
                onClick={() => setIsRegister(false)}
                className={`flex-1 py-2 text-sm sm:text-lg ${
                  !isRegister
                    ? "bg-[#33315B] text-white"
                    : "border border-[#33315B] text-[#33315B]"
                } rounded-l-lg`}
              >
                Log In
              </button>
              <button
                onClick={() => setIsRegister(true)}
                className={`flex-1 py-2 text-sm sm:text-lg ${
                  isRegister
                    ? "bg-[#33315B] text-white"
                    : "border border-[#33315B] text-[#33315B]"
                } rounded-r-lg`}
              >
                Register
              </button>
            </div>

            {/* Login Method Selection */}
            {!isRegister && (
              <div className="flex justify-center space-x-4 mb-4">
                <button
                  onClick={() => setLoginMethod("mobile")}
                  className={`text-sm underline ${
                    loginMethod === "mobile"
                      ? "font-bold text-[#33315B]"
                      : "text-gray-600"
                  } hover:text-[#555]`}
                >
                  Login With Mobile Number
                </button>
                <button
                  onClick={() => setLoginMethod("email")}
                  className={`text-sm underline ${
                    loginMethod === "email"
                      ? "font-bold text-[#33315B]"
                      : "text-gray-600"
                  } hover:text-[#555]`}
                >
                  Login With Email
                </button>
              </div>
            )}

            {/* Form */}
            <form
              className="space-y-4"
              onSubmit={
                isRegister
                  ? handleSubmit
                  : loginMethod === "mobile"
                  ? handleOTPLogin
                  : handlePasswordLogin
              }
            >
              {/* Email Input (Only shown when login with email OR for register) */}
              {(loginMethod === "email" || isRegister) && (
                <div>
                  <label
                    htmlFor="email"
                    className="block text-gray-700 text-sm font-bold mb-1"
                  >
                    Your Email
                  </label>
                  <input
                    type="email"
                    name="applicant_email"
                    value={formData.applicant_email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#33315B]"
                    required
                  />
                </div>
              )}

              {/* Mobile Number Input (Only when logging in with mobile OR registering) */}
              {(loginMethod === "mobile" || isRegister) && (
                <div>
                  <label
                    htmlFor="mobile"
                    className="block text-gray-700 text-sm font-bold mb-1"
                  >
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    name="applicant_mobile"
                    value={formData.applicant_mobile}
                    onChange={handleChange}
                    placeholder="Enter your mobile number"
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#33315B]"
                    required
                  />
                </div>
              )}

              {/* Password Input (Only for Login with Email or Registration) */}
              {(loginMethod === "email" || isRegister) && (
                <div>
                  <label
                    htmlFor="password"
                    className="block text-gray-700 text-sm font-bold mb-1"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Enter your password"
                      className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#33315B]"
                      required
                    />

                    {/* Eye Icon to Show Password on Hold */}
                    <span
                      className="absolute inset-y-0 right-4 flex items-center text-gray-500 cursor-pointer"
                      onMouseDown={() => setShowPassword(true)} // Desktop: Show password while holding
                      onMouseUp={() => setShowPassword(false)} // Desktop: Hide password when released
                      onMouseLeave={() => setShowPassword(false)} // Desktop: Hide if cursor leaves the button
                      onTouchStart={() => setShowPassword(true)} // Mobile: Show password while touching
                      onTouchEnd={() => setShowPassword(false)} // Mobile: Hide password when touch is released
                    >
                      👁️
                    </span>
                  </div>
                </div>
              )}

              {/* Remember Me & Forgot Password (Only for Login with Email) */}
              {!isRegister && loginMethod === "email" && (
                <div className="flex items-center justify-between text-lg">
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      setIsModalOpenForgetPassword(true); // Open the Forgot Password modal
                      forgotPasswordOTP(); // Call the forgot password API method
                    }}
                    className="text-[#33315B] text-base hover:underline"
                  >
                    Forgot Password?
                  </a>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full font-semibold bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-[#2A2A5C] py-2 text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                {loading
                  ? loginMethod === "mobile"
                    ? "Sending OTP..."
                    : "Processing..."
                  : isRegister
                  ? "Register"
                  : loginMethod === "mobile"
                  ? "Send OTP"
                  : "Log In"}
              </button>
            </form>

            {/* Social Sign-In */}
            <div className="mt-6 text-center">
              {/* <p className="text-gray-600 mb-4">
                {isRegister ? "Or Sign Up With" : "Or Sign In With"}
              </p> */}
              <div className="flex justify-center space-x-4">
                {/* <button className="p-3 bg-gray-100 rounded-full hover:bg-gray-200">
                  <img
                    src="/assets/HomePage/Google.png"
                    alt="Google"
                    className="h-6 w-6"
                  />
                </button> */}
                {/* <button className="p-3 bg-gray-100 rounded-full hover:bg-gray-200">
                  <img
                    src="/assets/HomePage/Apple.png"
                    alt="Apple"
                    className="h-6 w-6"
                  />
                </button> */}
              </div>
            </div>

            {/* Register Link */}
            {!isRegister && (
              <p className="mt-6 text-center text-gray-600">
                Don't Have An Account?{" "}
                <button
                  onClick={() => setIsRegister(true)}
                  className="text-[#33315B] hover:underline"
                >
                  Register
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
      {/* OTP Verification Modal (Sign-Up) */}
      <OTPModal
        isOpen={isModalOpen}
        closeModal={() => setIsModalOpen(false)}
        applicantMobile={formData.applicant_mobile}
        applicantIsdCode="+91"
        authType={authType}
        onVerificationSuccess={handleVerificationSuccess} // Pass callback
      />
      <ForgotPasswordModal
        isOpen={isModalOpenForgetPassword}
        setIsOpen={setIsModalOpenForgetPassword}
        forgotPasswordOTP={forgotPasswordOTP} // Pass forgotPasswordOTP function
      />

      <Footer />
    </div>
  );
};

export default Login;
