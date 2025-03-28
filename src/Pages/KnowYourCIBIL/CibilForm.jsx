import React, { useEffect, useState } from "react";
import Header from "../../Components/Header";
import Footer from "../../Components/Footer";
import { toast } from "react-toastify";
import { fetchAdminDashboard } from "../../api/api"; // Assuming this function exists
import SEO from "../../Components/SEO";

const getUrlParameter = (sParam) => {
  const params = new URLSearchParams(window.location.search);
  return params.get(sParam) || "";
};

const CibilForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    pan: "",
    email: "",
    consent: "N",
    lead_source: window.location.href,
    utm_source: "",
    utm_medium: "",
    utm_content: "",
    utm_campaign: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      utm_source: getUrlParameter("utm_source"),
      utm_medium: getUrlParameter("utm_medium"),
      utm_content: getUrlParameter("utm_content"),
      utm_campaign: getUrlParameter("utm_campaign"),
    }));
  }, []);

  const handleInputChange = (e) => {
    const { id, value } = e.target;

    let formattedValue = value;
    if (id === "pan") {
      formattedValue = value.toUpperCase().replace(/\s/g, ""); // Uppercase & no spaces
      if (!/^[A-Z]{0,5}[0-9]{0,4}[A-Z]{0,1}$/.test(formattedValue)) return;
    }

    if (id === "mobile") {
      formattedValue = value.replace(/\D/g, "").slice(0, 10); // Only digits, max 10
    }

    setFormData((prev) => ({ ...prev, [id]: formattedValue }));
  };

  const handleConsentChange = (e) => {
    setFormData((prev) => ({ ...prev, consent: e.target.checked ? "Y" : "N" }));
  };

  const sendToGoogleSheet = async (formData) => {
    console.log(formData);

    const currentdate = new Date();
    const formattedDate = `${currentdate.getDate()}/${
      currentdate.getMonth() + 1
    }/${currentdate.getFullYear()} ${currentdate.getHours()}:${currentdate.getMinutes()}:${currentdate.getSeconds()}`;

    const formDataToSend = new FormData();
    formDataToSend.append("Date", formattedDate);
    formDataToSend.append("Name", formData.name);
    formDataToSend.append("Phone", formData.mobile);
    formDataToSend.append("Email", formData.email);
    formDataToSend.append("PAN", formData.pan);
    formDataToSend.append("Lead-Source", formData.lead_source);
    formDataToSend.append("UTM-Source", formData.utm_source);
    formDataToSend.append("UTM-Medium", formData.utm_medium);
    formDataToSend.append("UTM-Content", formData.utm_content);
    formDataToSend.append("UTM-Campaign", formData.utm_campaign);

    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbz-2CMxY7rgZXKbsgzvD4gUZds8x1PyX2kxO92j5w1C3h5k9uDP0kBK6pwqhLZH7dYeBQ/exec",
        {
          method: "POST",
          body: formDataToSend,
        }
      );
    } catch (error) {
      console.error("Error sending data to Google Sheet:", error);
    }
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   if (!formData.name || !formData.mobile || !formData.pan || !formData.email) {
  //     toast.error("All fields are required!");
  //     return;
  //   }

  //   if (formData.mobile.length !== 10) {
  //     toast.error("Mobile number must be 10 digits!");
  //     return;
  //   }

  //   if (formData.pan.length !== 10) {
  //     toast.error("PAN must be exactly 10 characters!");
  //     return;
  //   }

  //   if (formData.consent !== "Y") {
  //     toast.error("You must accept the Terms and Conditions!");
  //     return;
  //   }

  //   setLoading(true);

  //   try {
  //     await sendToGoogleSheet(formData);
  //     const response = await fetchAdminDashboard(
  //       "/admin/dashboard/credit-score",
  //       "post",
  //       formData
  //     );

  //     if (response.success) {
  //       toast.success(
  //         "CIBIL Score request submitted successfully! Please check your email for the credit report."
  //       );
  //     } else {
  //       // ✅ Extract and Show Error Message
  //       const errorMessage =
  //         response?.error?.message || "Error submitting request. Please try again.";
  //       toast.error(errorMessage);
  //     }
  //   } catch (error) {
  //     console.error("Error:", error);

  //     // ✅ Handle Backend API Errors Properly
  //     const errorMessage =
  //       error?.response?.data?.error?.message || // Extract "Consumer Not Found In Bureau"
  //       error?.response?.data?.message || // Generic API error message
  //       error?.message || // Default axios error
  //       "Something went wrong!";

  //     toast.error(errorMessage); // Show error in toast
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.mobile ||
      !formData.pan ||
      !formData.email
    ) {
      toast.error("All fields are required!");
      return;
    }

    if (formData.mobile.length !== 10) {
      toast.error("Mobile number must be 10 digits!");
      return;
    }

    if (formData.pan.length !== 10) {
      toast.error("PAN must be exactly 10 characters!");
      return;
    }

    if (formData.consent !== "Y") {
      toast.error("You must accept the Terms and Conditions!");
      return;
    }

    setLoading(true);

    try {
      await sendToGoogleSheet(formData);

      const response = await fetchAdminDashboard(
        "/admin/dashboard/credit-score",
        "post",
        formData
      );

      console.log("API Response:", response); // 🔍 Debugging log
      console.log("Response Type:", typeof response); // Check if it's an object

      // ✅ Fix: Ensure `response.data.success` is explicitly checked
      if (response?.data?.success === true) {
        toast.success(
          "CIBIL Score request submitted successfully! Please check your email for the credit report."
        );
      } else {
        // ✅ Extract and Show Error Message Properly
        const errorMessage =
          response?.data?.message || // If API sends a direct message
          response?.data?.error?.message || // Extract error object
          response?.data?.error || // If error is a plain string
          "Error submitting request. Please try again.";

        toast.error(errorMessage);
      }
    } catch (error) {
      console.error("❌ Error in API call:", error);

      // ✅ Handle Backend API Errors Properly
      const errorMessage =
        error?.response?.data?.error?.message || // Extract API nested error
        error?.response?.data?.message || // Generic API error
        error?.message || // Default axios error
        "Something went wrong!";

      toast.error(errorMessage); // Show error in toast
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
      <div className="max-w-6xl mx-auto p-8 bg-white shadow-md mt-32">
        <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-6">
          Best Loans{" "}
          <span className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] bg-clip-text text-transparent">
            FREE CIBIL
          </span>{" "}
          Score Form
        </h1>

        <div className="font-semibold">
          <span className="text-red-600">Note:</span> Please enter the mobile
          number which is linked to your PAN Card.
          <br /> Also please check all the details again before submitting the
          form.
        </div>

        <form onSubmit={handleSubmit}>
          <div className="bg-gray-100 w-full max-w-[1100px] p-6 mt-10 mb-8">
            <h2 className="text-4xl font-semibold text-gray-800 mb-4">
              Enter Your Details for CIBIL Score
            </h2>
            <div className="border mb-10"></div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {/* Full Name */}
              <div className="col-span-1">
                <label htmlFor="name" className="block font-medium mb-2">
                  Full Name <span className="text-red-600">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Enter Full Name"
                  className="w-full bg-white text-gray-700 h-[67px] px-4"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
                <p className="text-xs">
                  Please enter your name <b>as per PAN Card</b>
                </p>
              </div>

              {/* Mobile Number */}
              <div className="col-span-1">
                <label htmlFor="mobile" className="block font-medium mb-2">
                  Mobile Number (10-digits)
                  <span className="text-red-600">*</span>
                </label>
                <input
                  id="mobile"
                  type="text"
                  placeholder="Enter Mobile Number"
                  className="w-full bg-white text-gray-700 h-[67px] px-4"
                  value={formData.mobile}
                  onChange={handleInputChange}
                  required
                />
                <p className="text-xs">
                  Please enter the <b>correct</b> mobile number{" "}
                  <b> linked to your PAN Card (eg. 9876543210)</b>
                </p>
              </div>

              {/* PAN Card */}
              <div className="col-span-1">
                <label htmlFor="pan" className="block font-medium mb-2">
                  PAN Card Number<span className="text-red-600">*</span>
                </label>
                <input
                  id="pan"
                  type="text"
                  placeholder="Enter PAN Card Number"
                  className="w-full bg-white text-gray-700 h-[67px] px-4"
                  value={formData.pan}
                  onChange={handleInputChange}
                  maxLength={10}
                  required
                />
                <p className="text-xs">
                  Please enter your <b>PAN Number</b> Correctly.
                </p>
              </div>

              {/* Email ID */}
              <div className="col-span-1">
                <label htmlFor="email" className="block font-medium mb-2">
                  Email ID<span className="text-red-600">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter Email ID"
                  className="w-full bg-white text-gray-700 h-[67px] px-4"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
                <p className="text-xs">
                  Please enter your Email ID Correctly or else you will{" "}
                  <b>not receive</b> Credit Report.
                </p>
              </div>
            </div>
          </div>

          {/* Terms & Submit */}
          <div className="mb-6">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                className="h-4 w-4"
                checked={formData.consent === "Y"}
                onChange={handleConsentChange}
              />
              <span className="text-sm">
                I acknowledge and accept the{" "}
                <a href="#" className="text-blue-500 underline">
                  Terms and Conditions
                </a>{" "}
                applicable and available on the site.
              </span>
            </label>
          </div>

          <div className="flex justify-center items-center">
            <button
              type="submit"
              className="w-[500px] font-semibold text-[20px] bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-[#33315B] py-2 px-4 rounded hover:from-[#C69347] hover:via-[#F4DA99] hover:to-[#BA8F40] transition-all flex justify-center items-center"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <svg
                    className="animate-spin h-5 w-5 text-[#33315B]"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v2a6 6 0 00-6 6H4z"
                    ></path>
                  </svg>
                  <span>Loading...</span>
                </div>
              ) : (
                "SUBMIT"
              )}
            </button>
          </div>
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default CibilForm;
