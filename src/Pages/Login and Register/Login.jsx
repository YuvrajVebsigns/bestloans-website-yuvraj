// import React, { useState } from "react";
// import Header from "../../Components/Header";
// import Footer from "../../Components/Footer";

// const Login = () => {
//   const [isRegister, setIsRegister] = useState(false); // State for tab toggle

//   return (
//     <div className="font-helvetica">
//       <Header style={{ backgroundColor: "#ffffff", color: "black" }} />
//       <div
//         className="relative font-helvetica bg-cover bg-center bg-no-repeat h-[200px] sm:h-[312px] mt-24 flex items-center justify-center"
//         style={{
//           backgroundImage: `url('/assets/Calculator/CalculatorHeader.jpg')`,
//         }}
//       >
//         <div className="absolute inset-0 bg-[#1B1B3A] bg-opacity-50"></div>
//         <div className="relative z-10 text-center text-white">
//           <h1 className="text-3xl sm:text-5xl font-bold mb-3">
//             {isRegister ? "Register" : "Login"}
//           </h1>
//           <p className="text-sm sm:text-base font-semibold">
//             <span className="text-gray-300">Home</span> &gt;&nbsp;
//             <span className="text-[#00CDE5]">
//               {isRegister ? "Register" : "Login"}
//             </span>
//           </p>
//         </div>
//       </div>

//       <div
//         className="flex items-center justify-center min-h-screen bg-gray-100 p-4"
//         style={{
//           backgroundImage: "url('/assets/HomePage/WhyChooseBG.png')", // Replace with your image path
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           backgroundRepeat: "no-repeat",
//         }}
//       >
//         <div className="flex flex-col lg:flex-row bg-white shadow-lg  overflow-hidden max-w-4xl w-full">
//           {/* Left Side: Image Section */}
//           <div className="hidden lg:block lg:w-1/2 bg-gray-200">
//             <img
//               src="/assets/HomePage/LoginBG.jpg" // Replace with the correct image path
//               alt="Login Illustration"
//               className="object-cover h-full w-full"
//             />
//           </div>

//           {/* Right Side: Form Section */}
//           <div className="w-full lg:w-1/2 p-8">
//             <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">
//               {isRegister ? "Create an Account" : "Welcome Back"}
//             </h2>
//             <p className="text-gray-600 mb-6 text-center">
//               {isRegister
//                 ? "Sign up to get started"
//                 : "Sign in to your account"}
//             </p>

//             {/* Tabs for Login/Register */}
//             <div className="flex items-center justify-center mb-6">
//               <button
//                 onClick={() => setIsRegister(false)}
//                 className={`px-6 py-2 w-1/2 rounded-l-lg ${
//                   !isRegister
//                     ? "bg-[#00CDE5] text-white"
//                     : "border border-[#00CDE5] text-[#00CDE5]"
//                 }`}
//               >
//                 Log In
//               </button>
//               <button
//                 onClick={() => setIsRegister(true)}
//                 className={`px-6 py-2 w-1/2 rounded-r-lg ${
//                   isRegister
//                     ? "bg-[#00CDE5] text-white"
//                     : "border border-[#00CDE5] text-[#00CDE5]"
//                 }`}
//               >
//                 Register
//               </button>
//             </div>

//             {/* Form */}
//             <form className="space-y-4">
//               {/* Email Input */}
//               <div>
//                 <label
//                   htmlFor="email"
//                   className="block text-gray-700 text-sm font-bold mb-1"
//                 >
//                   Your Email
//                 </label>
//                 <input
//                   type="email"
//                   id="email"
//                   placeholder="Enter your email"
//                   className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-[#00CDE5]"
//                 />
//               </div>

//               {/* Mobile Number Input (Only for Register) */}
//               {isRegister && (
//                 <div>
//                   <label
//                     htmlFor="mobile"
//                     className="block text-gray-700 text-sm font-bold mb-1"
//                   >
//                     Mobile Number
//                   </label>
//                   <input
//                     type="tel"
//                     id="mobile"
//                     placeholder="Enter your mobile number"
//                     className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-[#00CDE5]"
//                   />
//                 </div>
//               )}

//               {/* Password Input */}
//               <div>
//                 <label
//                   htmlFor="password"
//                   className="block text-gray-700 text-sm font-bold mb-1"
//                 >
//                   Password
//                 </label>
//                 <div className="relative">
//                   <input
//                     type="password"
//                     id="password"
//                     placeholder="Enter your password"
//                     className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-[#00CDE5]"
//                   />
//                   <span className="absolute inset-y-0 right-4 flex items-center text-gray-500 cursor-pointer">
//                     👁️
//                   </span>
//                 </div>
//               </div>

//               {/* Remember Me & Forgot Password (Only for Login) */}
//               {!isRegister && (
//                 <div className="flex items-center justify-between">
//                   <label className="inline-flex items-center">
//                     <input
//                       type="checkbox"
//                       className="text-[#00CDE5] border-gray-300 rounded focus:ring-[#00CDE5]"
//                     />
//                     <span className="ml-2 text-gray-600 text-sm">
//                       Remember Me
//                     </span>
//                   </label>
//                   <a
//                     href="#"
//                     className="text-sm text-[#00CDE5] hover:underline"
//                   >
//                     Forgot Password?
//                   </a>
//                 </div>
//               )}

//               {/* Submit Button */}
//               <button
//                 type="submit"
//                 className="w-full bg-[#00CDE5] text-white py-2 rounded-md text-lg hover:bg-teal-600"
//               >
//                 {isRegister ? "Register" : "Log In"}
//               </button>
//             </form>

//             {/* Social Sign-In */}
//             <div className="mt-6 text-center">
//               <p className="text-gray-600 mb-4">
//                 {isRegister ? "Or Sign Up With" : "Or Sign In With"}
//               </p>
//               <div className="flex justify-center space-x-4">
//                 <button className="p-3 bg-gray-100 rounded-full hover:bg-gray-200">
//                   <img
//                     src="/assets/HomePage/Google.png"
//                     alt="Google"
//                     className="h-6 w-6"
//                   />
//                 </button>
//                 <button className="p-3 bg-gray-100 rounded-full hover:bg-gray-200">
//                   <img
//                     src="/assets/HomePage/Apple.png"
//                     alt="Apple"
//                     className="h-6 w-6 "
//                   />
//                 </button>
//               </div>
//             </div>

//             {/* Register Link */}
//             {!isRegister && (
//               <p className="mt-6 text-center text-gray-600">
//                 Don't Have An Account?{" "}
//                 <button
//                   onClick={() => setIsRegister(true)}
//                   className="text-[#00CDE5] hover:underline"
//                 >
//                   Register
//                 </button>
//               </p>
//             )}
//           </div>
//         </div>
//       </div>
//       <Footer />
//     </div>
//   );
// };

// export default Login;

import React, { useState } from "react";
import Header from "../../Components/Header";
import Footer from "../../Components/Footer";
import { authenticateApplicant } from "../../api/api";
import { toast } from "react-toastify"; // Import toast

const Login = () => {
  const [isRegister, setIsRegister] = useState(false); // State for tab toggle
  const [formData, setFormData] = useState({
    applicant_email: "",
    applicant_mobile: "",
    applicant_isd_code: "+91",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const requestData = {
      ...formData,
      isd_code: "+91", // Ensure it's included in the request data
    };

    try {
      // Call authenticateApplicant function for the sign-up API
      const response = await authenticateApplicant(
        requestData,
        "/applicant/auth/sign_up",
        "post"
      );

      console.log("Response Data:", response); // Log the response for debugging

      // Access the correct fields inside response.data
      if (response.data.success) {
        toast.success("Sign-up successful!");
      } else {
        toast.error(response.data.message || "Something went wrong.");
      }
    } catch (error) {
      console.error("Error:", error); // Log the error for debugging
      toast.error("Error connecting to server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-helvetica text-[18px]">
      <Header style={{ backgroundColor: "#ffffff", color: "black" }} />

      {/* Header Section */}
      {/* <div
        className="relative font-helvetica bg-cover bg-center bg-no-repeat h-[200px] sm:h-[312px] mt-24 flex items-center justify-center"
        style={{
          backgroundImage: `url('/assets/HomePage/BannerHeader.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-[#1B1B3A] bg-opacity-50"></div>
        <div className="relative z-10 text-center text-white">
          <h1 className="text-2xl sm:text-5xl font-bold mb-2">
            {isRegister ? "Register" : "Login"}
          </h1>
          <p className="text-sm sm:text-base font-semibold">
            <span className="text-gray-300">Home</span> &gt;&nbsp;
            <span className="text-[#00CDE5]">
              {isRegister ? "Register" : "Login"}
            </span>
          </p>
        </div>
      </div> */}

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
          <div className="hidden lg:block lg:w-1/2 bg-gray-200">
            <img
              src="/assets/HomePage/LoginBG.jpg" // Replace with the correct image path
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

            {/* Form */}
            <form className="space-y-4" onSubmit={handleSubmit}>
              {/* Email Input */}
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

              {/* Mobile Number Input (Only for Register) */}
              {isRegister && (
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

              {/* Password Input */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-gray-700 text-sm font-bold mb-1"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#33315B]"
                    required
                  />

                  <span className="absolute inset-y-0 right-4 flex items-center text-gray-500 cursor-pointer">
                    👁️
                  </span>
                </div>
              </div>

              {/* Remember Me & Forgot Password (Only for Login) */}
              {!isRegister && (
                <div className="flex items-center justify-between text-lg">
                  <label className="inline-flex items-center">
                    <input
                      type="checkbox"
                      className="text-[#33315B] border-gray-300 rounded focus:ring-[#33315B]"
                    />
                    <span className="ml-2 text-gray-600 text-base">Remember Me</span>
                  </label>
                  <a href="#" className="text-[#33315B] text-base hover:underline">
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
                {loading ? "Processing..." : isRegister ? "Register" : "Log In"}
              </button>
            </form>

            {/* Social Sign-In */}
            <div className="mt-6 text-center">
              <p className="text-gray-600 mb-4">
                {isRegister ? "Or Sign Up With" : "Or Sign In With"}
              </p>
              <div className="flex justify-center space-x-4">
                <button className="p-3 bg-gray-100 rounded-full hover:bg-gray-200">
                  <img
                    src="/assets/HomePage/Google.png"
                    alt="Google"
                    className="h-6 w-6"
                  />
                </button>
                <button className="p-3 bg-gray-100 rounded-full hover:bg-gray-200">
                  <img
                    src="/assets/HomePage/Apple.png"
                    alt="Apple"
                    className="h-6 w-6"
                  />
                </button>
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

      <Footer />
    </div>
  );
};

export default Login;
