import { ChevronsRight, Search } from "lucide-react";
import React, { useState } from "react";
import Header from "../../Components/Header";
import Footer from "../../Components/Footer";
import Calendar from "../../Components/Calendar";

const ApplyLoan = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMartialStatusOpen, setIsMartialStatusOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState("Loan Years");
  const [selectedOptionMartialStatus, setSelectedOptionMartialStatus] =
    useState("Martial Status");
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedState, setSelectedState] = useState("Select State");
  const [isDropdownOpenState, setIsDropdownOpenState] = useState(false);

  const options = Array.from(
    { length: 25 },
    (_, i) => `${i + 1} Year${i + 1 > 1 ? "s" : ""}`
  );

  const indianStates = [
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal",
    "Andaman and Nicobar Islands",
    "Chandigarh",
    "Dadra and Nagar Haveli and Daman and Diu",
    "Lakshadweep",
    "Delhi",
    "Puducherry",
  ];

  const toggleDropdown = () => setIsOpen(!isOpen);
  const toggleDropdownMartial = () =>
    setIsMartialStatusOpen(!isMartialStatusOpen);

  const handleOptionClick = (option) => {
    setSelectedOption(option);
    setIsOpen(false);
  };
  const handleStatusClick = (maritalStatusOptions) => {
    setSelectedOptionMartialStatus(maritalStatusOptions);
    setIsMartialStatusOpen(false);
  };
  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setIsCalendarOpen(false); // Close the popup after selecting a date
  };

  const formatDate = (date) => {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-indexed
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const toggleCalendar = () => {
    setIsCalendarOpen((prev) => !prev);
  };
  const toggleDropdownState = () => {
    setIsDropdownOpenState(!isDropdownOpenState);
  };

  const handleStateClick = (state) => {
    setSelectedState(state);
    setIsDropdownOpenState(false);
  };

  return (
    <div className="font-helvetica text-[18px]">
      <Header style={{ backgroundColor: "#ffffff", color: "black" }} />

      {/* Hero Section */}
      {/* <div
        className="relative font-helvetica bg-cover bg-center bg-no-repeat h-[200px] sm:h-[312px] mt-24 flex items-center justify-center"
        style={{
          backgroundImage: `url('/assets/Calculator/CalculatorHeader.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-[#1B1B3A] bg-opacity-50"></div>
        <div className="relative z-10 text-center text-white">
          <h1 className="text-3xl sm:text-5xl font-bold mb-3">Apply Loan</h1>
          <p className="text-sm sm:text-base font-semibold">
            <span className="text-gray-300">Home</span> &gt;&nbsp;
            <span className="text-[#00CDE5]">Apply Loan</span>
          </p>
        </div>
      </div> */}

      {/* Main Content */}
      <div className="flex flex-col justify-center items-center min-h-screen mt-32 bg-white">
        {/* Loan Details Section */}
        <div className="bg-gray-100 w-full max-w-[1100px] p-6 mt-10 mb-8">
          <h2 className="text-4xl font-semibold text-gray-800 mb-4">
            Loan Details
          </h2>
          <div className="border mb-10"></div>
          <form className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Loan Amount */}
            <div className="col-span-1">
              <label htmlFor="loanAmount" className="block font-medium mb-2">
                Loan Amount*
              </label>
              <input
                id="loanAmount"
                type="text"
                placeholder="Enter Loan Amount"
                className="w-full bg-white text-gray-700 h-[67px] px-4"
              />
            </div>

            {/* Monthly Income */}
            <div className="col-span-1">
              <label htmlFor="monthlyIncome" className="block font-medium mb-2">
                Monthly Income*
              </label>
              <input
                id="monthlyIncome"
                type="text"
                placeholder="Enter Monthly Income"
                className="w-full bg-white text-gray-700 h-[67px] px-4"
              />
            </div>

            {/* Purpose of Loan */}
            <div className="col-span-1">
              <label
                htmlFor="purposeOfLoan"
                className="block text-gray-700 font-medium mb-2"
              >
                Purpose of Loan*
              </label>
              <div className="w-full p-4 bg-white h-[67px] flex items-center">
                <span className="text-gray-700">Home Loan</span>
              </div>
            </div>

            {/* Loan Years */}
            <div className="col-span-1">
              <label
                htmlFor="loanYears"
                className="block text-gray-700 font-medium mb-2"
              >
                Loan Years*
              </label>
              <div className="relative w-full">
                {/* Dropdown Header */}
                <div
                  className="w-full p-4 bg-white h-[67px] cursor-pointer flex justify-between items-center"
                  onClick={toggleDropdown}
                >
                  <span className="text-gray-700">{selectedOption}</span>
                  <svg
                    className={`w-5 h-5 text-gray-500 transform transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 011.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>

                {/* Dropdown Menu */}
                {isOpen && (
                  <ul className="absolute z-10 w-full bg-white border border-gray-300 rounded-md mt-1 shadow-lg max-h-60 overflow-y-auto">
                    {options.map((option, index) => (
                      <li
                        key={index}
                        onClick={() => handleOptionClick(option)}
                        className="p-4 text-gray-700 hover:bg-gray-100 cursor-pointer"
                      >
                        {option}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </form>
        </div>

        {/* Personal Details Section */}
        <div className="bg-gray-100 w-full max-w-[1100px] p-6 mb-10">
          <h2 className="text-4xl font-semibold text-gray-800 mb-4">
            Personal Details
          </h2>
          <div className="border mb-10"></div>
          <form className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div className="col-span-1">
              <label htmlFor="fullName" className="block font-medium mb-2">
                Full Name*
              </label>
              <input
                id="fullName"
                type="text"
                placeholder="Enter Full Name"
                className="w-full bg-white text-gray-700 h-[67px] px-4"
              />
            </div>

            {/* Email */}
            <div className="col-span-1">
              <label htmlFor="Email" className="block font-medium mb-2">
                Email*
              </label>
              <input
                id="Email"
                type="email"
                placeholder="Enter Email"
                className="w-full bg-white text-gray-700 h-[67px] px-4"
              />
            </div>

            {/* Mobile Number */}
            <div className="col-span-1">
              <label
                htmlFor="mobileNumber"
                className="block text-gray-700 font-medium mb-2"
              >
                Mobile Number*
              </label>
              <input
                id="mobileNumber"
                type="number"
                placeholder="Enter Mobile Number"
                className="w-full bg-white text-gray-700 h-[67px] px-4"
              />
            </div>

            {/* Marital Status */}
            <div className="col-span-1">
              <label
                htmlFor="maritalStatus"
                className="block text-gray-700 font-medium mb-2"
              >
                Marital Status*
              </label>
              <div className="relative w-full">
                {/* Dropdown Header */}
                <div
                  className="w-full p-4 bg-white h-[67px] cursor-pointer flex justify-between items-center"
                  onClick={toggleDropdownMartial}
                >
                  <span className="text-gray-700">
                    {selectedOptionMartialStatus}
                  </span>
                  <svg
                    className={`w-5 h-5 text-gray-500 transform transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 011.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>

                {/* Dropdown Menu */}
                {isMartialStatusOpen && (
                  <ul className="absolute z-10 w-full bg-white border border-gray-300 rounded-md mt-1 shadow-lg max-h-60 overflow-y-auto">
                    {[
                      "Single",
                      "Married",
                      "Divorced",
                      "Widowed",
                      "Separated",
                      "Engaged",
                      "In a Relationship",
                    ].map((status, index) => (
                      <li
                        key={index}
                        onClick={() => handleStatusClick(status)}
                        className="p-4 text-gray-700 hover:bg-gray-100 cursor-pointer"
                      >
                        {status}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Birth Date */}
            <div className="col-span-1">
              <label
                htmlFor="birthDate"
                className="block text-gray-700 font-medium mb-2"
              >
                Birth Date*
              </label>
              <div className="relative w-full">
                {/* Input Field to Trigger Calendar */}
                <div
                  className="w-full p-4 bg-white h-[67px] cursor-pointer flex justify-between items-center"
                  onClick={() => setIsCalendarOpen(!isCalendarOpen)}
                >
                  <span className="text-gray-700">
                    {selectedDate ? formatDate(selectedDate) : "DD/MM/YYYY"}
                  </span>
                  <svg
                    className="w-5 h-5 text-gray-500"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 011.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>

                {/* Calendar Popup */}
                {isCalendarOpen && (
                  <div className="absolute z-10 top-full left-0 w-full mt-2">
                    <Calendar onDateSelect={(date) => handleDateSelect(date)} />
                  </div>
                )}
              </div>
            </div>
          </form>
        </div>

        {/* Address Details Section */}
        <div className="bg-gray-100 w-full max-w-[1100px] p-6 mb-10">
          <h2 className="text-4xl font-semibold text-gray-800 mb-4">
            Address Details
          </h2>
          <div className="border mb-10"></div>
          <form className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* House No/Name */}
            <div className="col-span-1">
              <label htmlFor="houseName" className="block font-medium mb-2">
                House No/Name*
              </label>
              <input
                id="houseName"
                type="text"
                placeholder="House No/Name"
                className="w-full bg-white text-gray-700 h-[67px] px-4"
              />
            </div>

            {/* Street */}
            <div className="col-span-1">
              <label htmlFor="Street" className="block font-medium mb-2">
                Street*
              </label>
              <input
                id="Street"
                type="text"
                placeholder="Enter Street"
                className="w-full bg-white text-gray-700 h-[67px] px-4"
              />
            </div>

            {/* City */}
            <div className="col-span-1">
              <label
                htmlFor="city"
                className="block text-gray-700 font-medium mb-2"
              >
                City*
              </label>
              <input
                id="city"
                type="text"
                placeholder="Enter City"
                className="w-full bg-white text-gray-700 h-[67px] px-4"
              />
            </div>

            {/* State */}
            <div className="col-span-1">
              <label
                htmlFor="state"
                className="block text-gray-700 font-medium mb-2"
              >
                State*
              </label>
              <div className="relative w-full">
                {/* Dropdown Header */}
                <div
                  className="w-full p-4 bg-white h-[67px] cursor-pointer flex justify-between items-center"
                  onClick={toggleDropdownState}
                >
                  <span className="text-gray-700">{selectedState}</span>
                  <svg
                    className={`w-5 h-5 text-gray-500 transform transition-transform ${
                      isDropdownOpenState ? "rotate-180" : ""
                    }`}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 011.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>

                {/* Dropdown Menu */}
                {isDropdownOpenState && (
                  <ul className="absolute z-10 w-full bg-white border border-gray-300 rounded-md mt-1 shadow-lg max-h-60 overflow-y-auto">
                    {indianStates.map((state, index) => (
                      <li
                        key={index}
                        onClick={() => handleStateClick(state)}
                        className="p-4 text-gray-700 hover:bg-gray-100 cursor-pointer"
                      >
                        {state}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Pin Code */}
            <div className="col-span-1">
              <label
                htmlFor="city"
                className="block text-gray-700 font-medium mb-2"
              >
                Pin Code*
              </label>
              <input
                id="city"
                type="number"
                placeholder="Pin Code"
                className="w-full bg-white text-gray-700 h-[67px] px-4"
              />
            </div>
          </form>
        </div>

        <div className="flex justify-start w-full max-w-[1100px] mb-10">
          <button className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] gap-[4px] text-[#33315B] px-6 py-2 font-semibold hover:bg-gradient-to-r hover:from-[#C69347] hover:via-[#F4DA99] hover:to-[#BA8F40] h-[55px] w-[198px] flex items-center justify-start space-x-2">
            <span className="text-[14px] uppercase">Submit Now</span>
            <span className="font-extralight opacity-50">|</span>
            <ChevronsRight className="w-5 h-5 text-[#33315B]" />
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ApplyLoan;
