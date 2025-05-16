import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useRef } from "react";
import { useState } from "react";
import { toast } from "react-toastify"; // Make sure toastify is imported
import { useNavigate } from "react-router-dom";
import Header from "../../Components/Header";
import Footer from "../../Components/Footer";
import WhyChooseBL from "../HomePage/WhyChooseBL";
import { CircleCheckBig } from "lucide-react";
import LandingOTPVerify from "./LandingOTPVerify";
import { authenticateApplicant } from "../../api/api"; // Assuming API function

const LandingPage = () => {
  const getStartedRef = useRef(null);
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [panCard, setPanCard] = useState("");
  const [location, setLocation] = useState("");
  const [loanAmount, setLoanAmount] = useState("");
  const [loanType, setLoanType] = useState(""); // "Home Loan" or "Business Loan"
  const [isVerified, setIsVerified] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    console.log("LandingOTPVerify component is now visible in the DOM");
  }, []);

  const closeModal = () => {
    console.log("Closing OTP verification modal");
    setIsModalOpen(false);
  };

  const handleScroll = () => {
    getStartedRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // const handleSendOTP = async () => {
  //   if (!phone) {
  //     toast.error("Phone number is required."); // Display error if no phone number
  //     return;
  //   }

  //   setLoading(true);
  //   setError("");

  //   try {
  //     const response = await authenticateApplicant(
  //       { phone_number: phone, isd_code: "+91" },
  //       "/applicant/auth/landing-send_otp",
  //       "post"
  //     );

  //     if (response.data.success) {
  //       toast.success("OTP sent successfully!"); // Success toast
  //       console.log("OTP sent successfully!");
  //       setIsModalOpen(true); // Open modal on successful OTP send
  //     } else {
  //       toast.error(response.data.message || "Failed to send OTP."); // API error message
  //     }
  //   } catch (error) {
  //     console.error("Error:", error);
  //     toast.error("Error connecting to server. Please try again."); // Network error toast
  //     setError("Error connecting to server. Please try again.");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // const handleApplyLoan = async () => {
  //   e.preventDefault(); // Prevent page reload

  //   if (!fullName || !phone || !email || !panCard || !loanAmount) {
  //     toast.error("All fields are required!");
  //     return;
  //   }

  //   setLoading(true);
  //   try {
  //     const requestData = {
  //       full_name: fullName,
  //       phone_number: phone,
  //       email_address: email,
  //       pan_card_number: panCard,
  //       loan_amount_required: loanAmount,
  //     };

  //     const response = await authenticateApplicant(
  //       requestData,
  //       "/applicant/auth/landing-apply-loan",
  //       "post"
  //     );

  //     if (response.data.statusCode === 200) {
  //       toast.success("Application submitted successfully!");
  //       console.log("Loan Application Data:", response.data);
  //       setFullName("");
  //       setPhone("");
  //       setEmail("");
  //       setPanCard("");
  //       setLoanAmount("");
  //     } else {
  //       toast.error(response.data.message || "Application failed!");
  //     }
  //   } catch (error) {
  //     console.error("Error:", error);
  //     toast.error("Error connecting to server. Please try again.");
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const handleSendOTP = async () => {
    if (!phone || phone.length !== 10) {
      toast.error("Valid 10-digit phone number is required.");
      return;
    }

    setLoading(true);
    try {
      const response = await authenticateApplicant(
        { phone_number: phone, isd_code: "+91" },
        "/applicant/auth/landing-send_otp",
        "post"
      );

      // Check for successful response
      if (response.data?.success) {
        // Updated check
        toast.success("OTP sent successfully!");
        setIsModalOpen(true);
      } else {
        toast.error(response.data?.message || "Failed to send OTP.");
      }
    } catch (error) {
      console.error("OTP Send Error:", error);
      toast.error(error.response?.data?.message || "Error sending OTP.");
    } finally {
      setLoading(false);
    }
  };
  // In handleApplyLoan, reset form after success and handle navigation
  const handleApplyLoan = async (event) => {
    event.preventDefault();
    if (!fullName || !phone || !email || !panCard || !loanAmount || !loanType || !location) {
      toast.error("All fields are required!");
      return;
    }

    if (phone.length !== 10) {
      toast.error("Phone number should be exactly 10 digits.");
      return;
    }

    setLoading(true);
    try {
      const utmParams = getUTMParams();

      await sendToGoogleSheet({
        full_name: fullName,
        phone_number: phone,
        email_address: email,
        pan_card_number: panCard,
        location: location,
        loan_amount_required: loanAmount,
        loan_type: loanType,
        ...utmParams, // spread UTM values here
      });

      const response = await authenticateApplicant(
        {
          full_name: fullName,
          phone_number: phone,
          email_address: email,
          pan_card_number: panCard,
          location: location,
          loan_amount_required: loanAmount, // Now sends "5-10" instead of display text
          loan_type: loanType, // 🔥 added loan_type
        },
        "/applicant/auth/landing-apply-loan",
        "post"
      );

      if (response.data?.statusCode === 200) {
        toast.success("Application submitted!");
        // Reset form fields
        setFullName("");
        setPhone("");
        setEmail("");
        setPanCard("");
        setLocation("");
        setLoanAmount("");
        setLoanType("");

        // Redirect to confirmation page
        navigate("/");
      }
    } catch (error) {
      console.error("Application Error:", error);
      toast.error(error.response?.data?.userMessage || "Submission failed.");
    } finally {
      setLoading(false);
    }
  };

  const getUTMParams = () => {
    const searchParams = new URLSearchParams(window.location.search);

    return {
      lead_source: searchParams.get("lead_source") || "",
      utm_source: searchParams.get("utm_source") || "",
      utm_medium: searchParams.get("utm_medium") || "",
      utm_content: searchParams.get("utm_content") || "",
      utm_campaign: searchParams.get("utm_campaign") || "",
    };
  };

  const handleVerificationSuccess = () => {
    console.log("OTP verification successful, closing modal...");
    setIsModalOpen(false);
    setIsVerified(true);
    console.log("Verification state updated:", true);
  };

  const sendToGoogleSheet = async (data) => {
    console.log(data);

    const currentdate = new Date();
    const formattedDate = `${currentdate.getDate()}/${
      currentdate.getMonth() + 1
    }/${currentdate.getFullYear()} ${currentdate.getHours()}:${currentdate.getMinutes()}:${currentdate.getSeconds()}`;

    const formDataToSend = new FormData();
    formDataToSend.append("Date", formattedDate);
    formDataToSend.append("Full Name", data.full_name);
    formDataToSend.append("Phone", data.phone_number);
    formDataToSend.append("Email", data.email_address);
    formDataToSend.append("PAN", data.pan_card_number);
    formDataToSend.append("Loan Amount", data.loan_amount_required);
    formDataToSend.append("Loan Type", data.loan_type);
    formDataToSend.append("Location", data.location);
    formDataToSend.append("Lead-Source", data.lead_source || "");
    formDataToSend.append("UTM-Source", data.utm_source || "");
    formDataToSend.append("UTM-Medium", data.utm_medium || "");
    formDataToSend.append("UTM-Content", data.utm_content || "");
    formDataToSend.append("UTM-Campaign", data.utm_campaign || "");

    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbyv_pjE6TK6LWRL9zDQL6y4RtatsVS21sMPMNbkvBUSrLsTCZhiUguEyTM5PfD-ufdMmQ/exec",
        {
          method: "POST",
          body: formDataToSend,
        }
      );
    } catch (error) {
      console.error("Error sending data to Google Sheet:", error);
    }
  };

  return (
    <div className="font-helvetica">
      <Header />

      <div className="flex flex-col-reverse md:flex-row-reverse items-center gap-12 mt-16 md:mt-32 justify-between px-4 sm:px-6 md:px-8 py-8 sm:py-10 md:py-12 max-w-7xl mx-auto">
        {/* Left Section - Text */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:w-1/2 text-center md:text-left px-2 sm:px-4 mt-6 md:mt-0"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
            Turn Your Dream Home Into Reality with{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B8892B] to-[#E4C580]">
              Best Loans
            </span>
            .
          </h1>
          <p className="text-gray-600 mb-6 text-base sm:text-lg leading-relaxed">
            Affordable, Transparent & Hassle-Free Home Loans Tailored Just for
            You.
          </p>
          <motion.button
            whileHover={{ scale: 1.07 }}
            transition={{ duration: 0.3 }}
            onClick={handleScroll}
            className="bg-gradient-to-r from-[#B8892B] via-[#E4C580] to-[#C69347] text-[#33315B] px-5 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Get a Free Quote
          </motion.button>
        </motion.div>

        {/* Right Section - Image */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="md:w-1/2 flex justify-center px-2 sm:px-4"
        >
          <img
            src="/assets/LandingPage/LPHero.jpg"
            alt="Loan Promotion"
            className="max-w-full h-auto sm:max-w-[80%] md:max-w-full rounded-2xl shadow-lg"
          />
        </motion.div>
      </div>

      <WhyChooseBL />
      <div className="bg-white px-6 md:px-10 py-16 font-helvetica">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {/* Left Section */}
          <div className="relative md:col-span-2">
            <motion.img
              src="/assets/about us/1200X800.png"
              alt="Team Discussion"
              className="h-[250px] md:h-[380px] object-contain w-full"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
            />
          </div>

          {/* Right Section */}
          <motion.div
            className="relative h-[250px] md:h-[380px] w-full md:w-[370px] bg-[url('/assets/AboutUs/LoanBackground.png')] bg-cover bg-center"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-[#F6F6F8] bg-opacity-30"></div>
            <div className="relative p-6 md:p-8">
              <p className="text-cyan-500 text-xs md:text-sm font-semibold mb-1 md:mb-2 tracking-wide">
                LOAN REASONS
              </p>
              <h2 className="text-2xl md:text-[45px] font-bold text-[#2B2B5E] leading-snug mb-3 md:mb-4">
                Benefits of Taking a Home Loan?
              </h2>
            </div>
          </motion.div>
        </div>

        {/* Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-6 md:mt-8">
          {[
            {
              title: "Afford Your Dream Home",
              text: "A home loan bridges the gap between your savings and the cost of your dream house.",
            },
            {
              title: "Tax Benefits",
              text: "Save on taxes with deductions on interest and principal repayment under Sections 80C and 24(b) of the Income Tax Act.",
            },
            {
              title: "Wealth Creation",
              text: "Owning a home is an asset that appreciates in value over time.",
            },
            {
              title: "Flexible Repayment Options",
              text: "Manage your budget with EMIs tailored to your financial capacity.",
            },
            {
              title: "Low Interest Rates",
              text: "With lenders like Best Loans, financing your home is now more affordable than ever.",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 p-4 md:p-6 flex flex-col relative"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg md:text-xl font-semibold text-[#2B2B5E] mb-2 md:mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm md:text-base flex-grow">
                {item.text}
              </p>
              <div className="absolute bottom-0 left-0 right-0 h-[3px] md:h-[4px] bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347]"></div>
            </motion.div>
          ))}
        </div>
      </div>

      <div
        ref={getStartedRef}
        className="flex flex-col-reverse md:flex-row items-center justify-between px-6 sm:px-12 md:px-24 py-8 sm:py-10 md:py-12 h-auto mx-auto bg-gradient-to-r from-gray-100 to-white gap-64" // Added 'gap-8' here
      >
        {/* Left Section - Text and Image */}
        <div className="md:w-1/2 text-center md:text-left hidden sm:block">
          <img
            src="/assets/LandingPage/FormImage.svg"
            alt="About Us Illustration"
            className="max-w-full h-auto mx-auto md:mx-0"
          />
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4 mt-3 sm:mt-4">
            Get Started With Your Home Loan
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mb-5 sm:mb-6">
            Unlock your dream home with Best Loans, your trusted home loan
            partner. Get quick approvals, competitive interest rates, and
            flexible repayment options tailored to your needs. Whether you're
            buying your first home or upgrading to a better one, we make the
            journey seamless and stress-free.
          </p>
        </div>

        {/* Right Section - Contact Form */}
        <div className="md:w-1/2 w-full mt-6 sm:mt-8 md:mt-0 flex flex-col items-center md:items-start px-4 sm:px-0">
          {/* Text Section */}
          <div className="text-center md:text-left mb-4 sm:mb-6 block md:hidden">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4 mt-3 sm:mt-4">
              Get Started With Your Home Loan
            </h2>
            <p className="text-gray-600 text-sm sm:text-base mb-5 sm:mb-6">
              Unlock your dream home with Best Loans, your trusted home loan
              partner. Get quick approvals, competitive interest rates, and
              flexible repayment options tailored to your needs. Whether you're
              buying your first home or upgrading to a better one, we make the
              journey seamless and stress-free.
            </p>
          </div>

          {/* Form Section */}
          <div className="bg-white shadow-lg rounded-lg p-5 sm:p-6 w-full max-w-xs sm:max-w-md md:max-w-lg">
            <form className="space-y-3 sm:space-y-4" onSubmit={handleApplyLoan}>
              <div>
                <label className="block text-gray-700 mb-1">
                  Your Full Name
                </label>
                <input
                  type="text"
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-300 text-sm sm:text-base"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>

              <div className="relative">
                <label className="block text-gray-700 mb-1">
                  Phone number (Only 10 Digit)
                </label>
                <input
                  type="tel"
                  className="w-full p-2 pr-16 border border-gray-300 rounded-lg focus:ring focus:ring-blue-300 text-sm sm:text-base"
                  placeholder="Enter your phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                {phone.length === 10 && (
                  <button
                    type="button"
                    className="absolute inset-y-0 right-2 top-7 px-3 text-[#33315B] text-base font-semibold hover:underline flex items-center"
                    onClick={handleSendOTP}
                    disabled={loading || isVerified}
                  >
                    {isVerified ? (
                      <CircleCheckBig className="text-green-500" />
                    ) : loading ? (
                      "Sending..."
                    ) : (
                      "Verify"
                    )}
                  </button>
                )}
              </div>

              <div>
                <label className="block text-gray-700 mb-1">
                  Email address
                </label>
                <input
                  type="email"
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-300 text-sm sm:text-base"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-1">PAN Card No.</label>
                <input
                  type="text"
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-300 text-sm sm:text-base"
                  placeholder="Enter your PAN Card No."
                  value={panCard}
                  onChange={(e) => setPanCard(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-1">
                  Loan Amount Requirement
                </label>
                <select
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-300 text-sm sm:text-base"
                >
                  <option value="">Select Loan Amount</option>
                  <option value="₹0 - ₹20 Lakhs">₹0 - ₹20 Lakhs</option>
                  {Array.from({ length: 7 }, (_, i) => 20 + i * 10).map(
                    (amount) => (
                      <option
                        key={amount}
                        value={`₹${amount} Lakhs - ₹${amount + 10} Lakhs`}
                      >
                        ₹{amount} Lakhs - ₹{amount + 10} Lakhs
                      </option>
                    )
                  )}
                  <option value="₹90 Lakhs - ₹1 Crore">
                    ₹90 Lakhs - ₹1 Crore
                  </option>
                  <option value="₹1 Crore+">₹1 Crore+</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 mb-1">Loan Type</label>
                <select
                  value={loanType}
                  onChange={(e) => setLoanType(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-300 text-sm sm:text-base"
                >
                  <option value="">Select Loan Type</option>
                  <option value="First time Home Loan">
                    First time Home Loan
                  </option>
                  <option value="Balance Transfer Home Loan">
                    Balance Transfer Home Loan
                  </option>
                  <option value="NRI Home Loan">NRI Home Loan</option>
                  <option value="Business Loan of 10 Lakhs +">
                    Business Loan of 10 Lakhs +
                  </option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 mb-1">Location</label>
                <input
                  type="text"
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-300 text-sm sm:text-base"
                  placeholder="Enter your Location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] 
           text-[#33315B] px-4 sm:px-6 py-2 sm:py-3 
           rounded font-semibold text-base sm:text-lg 
           hover:bg-gradient-to-r hover:from-[#C69347] 
           hover:via-[#F4DA99] hover:to-[#BA8F40] 
           transition-all duration-300"
                disabled={loading}
              >
                {loading ? "Applying..." : "Apply Now"}
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="bg-[#33315B] text-white py-12 text-center">
        <h2 className="text-4xl font-bold mb-4">
          Ready to Buy Your Dream Home?
        </h2>
        <p className="text-lg mb-6">
          Talk to Our Loan Experts Today or Apply Online in Minutes
        </p>
        <div className="flex justify-center space-x-6">
          <button
            onClick={handleScroll}
            className="bg-white text-[#33315B] font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-gray-200 transition"
          >
            Apply Now
          </button>
          <button
            className="bg-gradient-to-r from-[#B8892B] to-[#E4C580] text-gray-900 font-semibold px-6 py-3 rounded-lg shadow-lg hover:shadow-xl transition"
            onClick={() => navigate("/contact-us")}
          >
            Call Us
          </button>
        </div>
      </div>

      {isModalOpen && (
        <LandingOTPVerify
          isOpen={isModalOpen}
          closeModal={closeModal}
          onSuccess={handleVerificationSuccess}
          applicantMobile={phone}
          applicantIsdCode="+91" // Add your default ISD code here
        />
      )}

      <Footer />
    </div>
  );
};

export default LandingPage;
