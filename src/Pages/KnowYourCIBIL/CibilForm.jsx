// import React from "react";
// import Header from "../../Components/Header";

// const CibilForm = () => {
//   return (
//     <div className="font-helvetica">
//         <Header style={{ backgroundColor: "#ffffff", color: "black" }} />
//       <div className="max-w-4xl mx-auto p-8 bg-white shadow-md rounded-2xl mt-32">
//         <h1 className="text-2xl font-bold mb-6">
//           ONLINE FREE CIBIL SCORE & REPORT ORDER FORM
//         </h1>
//         <form>
//           {/* Section 1 */}
//           <div className="mb-6">
//             <h2 className="text-lg font-semibold">
//               I WANT MY FREE CIBIL SCORE & REPORT
//             </h2>
//           </div>

//           {/* Section 2 */}
//           <div className="mb-6">
//             <h2 className="text-lg font-semibold mb-4">
//               TELL US ABOUT YOURSELF
//             </h2>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//               <input
//                 type="text"
//                 placeholder="First Name *"
//                 className="p-2 border border-gray-300 rounded"
//               />
//               <input
//                 type="text"
//                 placeholder="Middle Name"
//                 className="p-2 border border-gray-300 rounded"
//               />
//               <input
//                 type="text"
//                 placeholder="Last Name *"
//                 className="p-2 border border-gray-300 rounded"
//               />
//             </div>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
//               <input
//                 type="date"
//                 className="p-2 border border-gray-300 rounded"
//               />
//               <select className="p-2 border border-gray-300 rounded">
//                 <option>Gender *</option>
//                 <option>Male</option>
//                 <option>Female</option>
//                 <option>Other</option>
//               </select>
//             </div>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
//               <select className="p-2 border border-gray-300 rounded">
//                 <option>Identity Proof *</option>
//                 <option>Aadhaar</option>
//                 <option>PAN</option>
//                 <option>Passport</option>
//               </select>
//               <input
//                 type="text"
//                 placeholder="Identity Proof No. *"
//                 className="p-2 border border-gray-300 rounded"
//               />
//             </div>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
//               <select className="p-2 border border-gray-300 rounded">
//                 <option>Income Type *</option>
//                 <option>Salaried</option>
//                 <option>Self-Employed</option>
//                 <option>Other</option>
//               </select>
//               <input
//                 type="text"
//                 placeholder="Monthly Income (₹) *"
//                 className="p-2 border border-gray-300 rounded"
//               />
//             </div>
//           </div>

//           {/* Section 3 */}
//           <div className="mb-6">
//             <h2 className="text-lg font-semibold mb-4">HOW CAN WE REACH YOU</h2>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//               <input
//                 type="text"
//                 placeholder="Address *"
//                 className="p-2 border border-gray-300 rounded"
//               />
//               <input
//                 type="text"
//                 placeholder="State *"
//                 className="p-2 border border-gray-300 rounded"
//               />
//               <input
//                 type="text"
//                 placeholder="City *"
//                 className="p-2 border border-gray-300 rounded"
//               />
//             </div>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
//               <input
//                 type="text"
//                 placeholder="Pincode *"
//                 className="p-2 border border-gray-300 rounded"
//               />
//               <select className="p-2 border border-gray-300 rounded">
//                 <option>Telephone Type</option>
//                 <option>Mobile</option>
//                 <option>Landline</option>
//               </select>
//               <input
//                 type="text"
//                 placeholder="Telephone No. *"
//                 className="p-2 border border-gray-300 rounded"
//               />
//             </div>
//             <div className="grid grid-cols-1 mt-4">
//               <input
//                 type="email"
//                 placeholder="Email Address *"
//                 className="p-2 border border-gray-300 rounded"
//               />
//             </div>
//           </div>

//           {/* Terms & Submit */}
//           <div className="mb-6">
//             <label className="flex items-center space-x-2">
//               <input type="checkbox" className="h-4 w-4" />
//               <span className="text-sm">
//                 I acknowledge and accept the{" "}
//                 <a href="#" className="text-blue-500 underline">
//                   Terms and Conditions
//                 </a>{" "}
//                 applicable and available on the site.
//               </span>
//             </label>
//           </div>
//           <div>
//             <button
//               type="submit"
//               className="w-full bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600"
//             >
//               SUBMIT
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default CibilForm;

import React, { useState } from "react";
import Header from "../../Components/Header";
import Calendar from "../../Components/Calendar";
import Footer from "../../Components/Footer";

const CibilForm = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isGenderOpen, setIsGenderOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState("Loan Years");
  const [selectedOptionGender, setSelectedOptionGender] = useState("Gender");
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedState, setSelectedState] = useState("Select State");
  const [isDropdownOpenState, setIsDropdownOpenState] = useState(false);
  const [isIdentityOpen, setIsIdentityOpen] = useState(false);
  const [selectedIdentityProof, setSelectedIdentityProof] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [isIncomeOpen, setIsIncomeOpen] = useState(false);
  const [selectedIncomeType, setSelectedIncomeType] = useState("");
  const [isTelephoneOpen, setIsTelephoneOpen] = useState(false);
  const [selectedTelephoneType, setSelectedTelephoneType] = useState("");
  const [telephoneNumber, setTelephoneNumber] = useState("");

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
  const toggleDropdownGender = () => setIsGenderOpen(!isGenderOpen);

  const handleOptionClick = (option) => {
    setSelectedOption(option);
    setIsOpen(false);
  };
  const handleStatusClick = (maritalStatusOptions) => {
    setSelectedOptionGender(maritalStatusOptions);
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

  const toggleDropdownIdentity = () => {
    setIsIdentityOpen(!isIdentityOpen);
  };

  const handleIdentitySelect = (option) => {
    setSelectedIdentityProof(option);
    setIsIdentityOpen(false);
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const toggleDropdownIncome = () => {
    setIsIncomeOpen(!isIncomeOpen);
  };

  const handleIncomeSelect = (option) => {
    setSelectedIncomeType(option);
    setIsIncomeOpen(false);
  };

  const toggleDropdownTelephone = () => {
    setIsTelephoneOpen(!isTelephoneOpen);
  };

  const handleTelephoneSelect = (option) => {
    setSelectedTelephoneType(option);
    setIsTelephoneOpen(false);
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
      <div className="max-w-6xl mx-auto p-8 bg-white shadow-md  mt-32">
        <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-6">
          Best Loans{" "}
          <span className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] bg-clip-text text-transparent">
            FREE CIBIL
          </span>{" "}
          Score Form
        </h1>

        <form>
          {/* Section 2 */}
          {/* Customer Details Section (Tell Us About Yourself) */}
          <div className="bg-gray-100 w-full max-w-[1100px] p-6 mt-10 mb-8">
            <h2 className="text-4xl font-semibold text-gray-800 mb-4">
              TELL US ABOUT YOURSELF
            </h2>
            <div className="border mb-10"></div>
            <form className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {/* First Name */}
              <div className="col-span-1">
                <label htmlFor="firstName" className="block font-medium mb-2">
                  First Name*
                </label>
                <input
                  id="firstName"
                  type="text"
                  placeholder="Enter First Name"
                  className="w-full bg-white text-gray-700 h-[67px] px-4"
                />
              </div>

              {/* Middle Name */}
              <div className="col-span-1">
                <label htmlFor="middleName" className="block font-medium mb-2">
                  Middle Name*
                </label>
                <input
                  id="middleName"
                  type="text"
                  placeholder="Enter Middle Name"
                  className="w-full bg-white text-gray-700 h-[67px] px-4"
                />
              </div>

              {/* Last Name */}
              <div className="col-span-1">
                <label htmlFor="lastName" className="block font-medium mb-2">
                  Last Name*
                </label>
                <input
                  id="lastName"
                  type="text"
                  placeholder="Enter Last Name"
                  className="w-full bg-white text-gray-700 h-[67px] px-4"
                />
              </div>

              {/* Birth Date & Gender Section - 2 Inputs in One Row */}
              <div className="grid grid-cols-2 gap-4 col-span-3">
                {/* Birth Date */}
                <div className="col-span-1">
                  <label
                    htmlFor="birthDate"
                    className="block text-gray-700 font-medium mb-2"
                  >
                    Birth Date*
                  </label>
                  <div className="relative w-full">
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

                    {isCalendarOpen && (
                      <div className="absolute z-10 top-full left-0 w-full mt-2">
                        <Calendar
                          onDateSelect={(date) => handleDateSelect(date)}
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Gender */}
                <div className="col-span-1">
                  <label
                    htmlFor="gender"
                    className="block text-gray-700 font-medium mb-2"
                  >
                    Gender*
                  </label>
                  <div className="relative w-full">
                    <div
                      className="w-full p-4 bg-white h-[67px] cursor-pointer flex justify-between items-center"
                      onClick={toggleDropdownGender}
                    >
                      <span className="text-gray-700">
                        {selectedOptionGender}
                      </span>
                      <svg
                        className={`w-5 h-5 text-gray-500 transform transition-transform ${
                          isGenderOpen ? "rotate-180" : ""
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

                    {isGenderOpen && (
                      <ul className="absolute z-10 w-full bg-white border border-gray-300 rounded-md mt-1 shadow-lg max-h-60 overflow-y-auto">
                        {["Male", "Female", "Other"].map((status, index) => (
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
              </div>

              {/* Next Set of Inputs - Continue 3 per Row */}
              <div className="col-span-1">
                <label
                  htmlFor="identityProof"
                  className="block text-gray-700 font-medium mb-2"
                >
                  Identity Proof*
                </label>
                <div className="relative w-full">
                  {/* Dropdown Header */}
                  <div
                    className="w-full p-4 bg-white h-[67px] cursor-pointer flex justify-between items-center"
                    onClick={toggleDropdownIdentity}
                  >
                    <span className="text-gray-700">
                      {selectedIdentityProof || "Select Identity Proof"}
                    </span>
                    <svg
                      className={`w-5 h-5 text-gray-500 transform transition-transform ${
                        isIdentityOpen ? "rotate-180" : ""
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
                  {isIdentityOpen && (
                    <ul className="absolute z-10 w-full bg-white border border-gray-300 rounded-md mt-1 shadow-lg max-h-60 overflow-y-auto">
                      {["Aadhaar", "PAN", "Passport"].map((option, index) => (
                        <li
                          key={index}
                          onClick={() => handleIdentitySelect(option)}
                          className="p-4 text-gray-700 hover:bg-gray-100 cursor-pointer"
                        >
                          {option}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="col-span-1">
                <label htmlFor="phone" className="block font-medium mb-2">
                  Identity Proof No*
                </label>
                <input
                  id="identityProof"
                  type="text"
                  placeholder="Enter Identity Proof Number"
                  className="w-full bg-white text-gray-700 h-[67px] px-4"
                />
              </div>
              <div className="col-span-1">
                <label
                  htmlFor="uploadDocument"
                  className="block font-medium mb-2"
                >
                  Upload Document*
                </label>
                <div className="relative w-full p-4 bg-white h-[67px] cursor-pointer flex justify-between items-center border border-gray-300 rounded-md">
                  <input
                    id="uploadDocument"
                    type="file"
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    onChange={handleFileUpload}
                  />
                  <span className="text-gray-700">
                    {selectedFile ? selectedFile.name : "Choose a file"}
                  </span>
                  <svg
                    className="w-5 h-5 text-gray-500"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M3 10a1 1 0 011-1h4V5a1 1 0 112 0v4h4a1 1 0 110 2h-4v4a1 1 0 11-2 0v-4H4a1 1 0 01-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
              {/* Income Type Section */}
              <div className="col-span-1">
                <label
                  htmlFor="incomeType"
                  className="block text-gray-700 font-medium mb-2"
                >
                  Income Type*
                </label>
                <div className="relative w-full">
                  {/* Dropdown Header */}
                  <div
                    className="w-full p-4 bg-white h-[67px] cursor-pointer flex justify-between items-center "
                    onClick={toggleDropdownIncome}
                  >
                    <span className="text-gray-700">
                      {selectedIncomeType || "Select Income Type"}
                    </span>
                    <svg
                      className={`w-5 h-5 text-gray-500 transform transition-transform ${
                        isIncomeOpen ? "rotate-180" : ""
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
                  {isIncomeOpen && (
                    <ul className="absolute z-10 w-full bg-white border border-gray-300 rounded-md mt-1 shadow-lg max-h-60 overflow-y-auto">
                      {["Salaried", "Non-Salaried", "Self-Employed"].map(
                        (option, index) => (
                          <li
                            key={index}
                            onClick={() => handleIncomeSelect(option)}
                            className="p-4 text-gray-700 hover:bg-gray-100 cursor-pointer"
                          >
                            {option}
                          </li>
                        )
                      )}
                    </ul>
                  )}
                </div>
              </div>
              <div className="col-span-1">
                <label htmlFor="phone" className="block font-medium mb-2">
                  Monthly Income*
                </label>
                <input
                  id="identityProof"
                  type="text"
                  placeholder="Enter Monthly Income (₹)"
                  className="w-full bg-white text-gray-700 h-[67px] px-4"
                />
              </div>
              <div className="col-span-1">
                <label
                  htmlFor="uploadDocument"
                  className="block font-medium mb-2"
                >
                  Upload Latest Salary Slip (If Salaried)
                </label>
                <div className="relative w-full p-4 bg-white h-[67px] cursor-pointer flex justify-between items-center border border-gray-300 rounded-md">
                  <input
                    id="uploadDocument"
                    type="file"
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    onChange={handleFileUpload}
                  />
                  <span className="text-gray-700">
                    {selectedFile ? selectedFile.name : "Choose a file"}
                  </span>
                  <svg
                    className="w-5 h-5 text-gray-500"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M3 10a1 1 0 011-1h4V5a1 1 0 112 0v4h4a1 1 0 110 2h-4v4a1 1 0 11-2 0v-4H4a1 1 0 01-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
            </form>
          </div>

          {/* Section 3 */}
          <div className="bg-gray-100 w-full max-w-[1100px] p-6 mt-10 mb-8">
            <h2 className="text-4xl font-semibold text-gray-800 mb-4">
              HOW CAN WE REACH YOU
            </h2>
            <div className="border mb-10"></div>
            <form className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Name Section - 3 Inputs in One Row */}
              <div className="col-span-1">
                <label htmlFor="address" className="block font-medium mb-2">
                  Address*
                </label>
                <input
                  id="address"
                  type="text"
                  placeholder="Enter Address"
                  className="w-full bg-white text-gray-700 h-[67px] px-4"
                />
              </div>
              <div className="col-span-1">
                <label htmlFor="state" className="block font-medium mb-2">
                  State*
                </label>
                <input
                  id="state"
                  type="text"
                  placeholder="Enter State"
                  className="w-full bg-white text-gray-700 h-[67px] px-4"
                />
              </div>
              <div className="col-span-1">
                <label htmlFor="city" className="block font-medium mb-2">
                  City*
                </label>
                <input
                  id="city"
                  type="text"
                  placeholder="Enter City"
                  className="w-full bg-white text-gray-700 h-[67px] px-4"
                />
              </div>

              {/* Next Set of Inputs - Continue 3 per Row */}

              <div className="col-span-1">
                <label htmlFor="pinCode" className="block font-medium mb-2">
                  PIN Code*
                </label>
                <input
                  id="pinCode"
                  type="text"
                  placeholder="Enter PIN Code"
                  className="w-full bg-white text-gray-700 h-[67px] px-4"
                />
              </div>
              <div className="col-span-1">
                <label
                  htmlFor="telephoneType"
                  className="block text-gray-700 font-medium mb-2"
                >
                  Telephone Type*
                </label>
                <div className="relative w-full">
                  {/* Dropdown Header */}
                  <div
                    className="w-full p-4 bg-white h-[67px] cursor-pointer flex justify-between items-center "
                    onClick={toggleDropdownTelephone}
                  >
                    <span className="text-gray-700">
                      {selectedTelephoneType || "Select Telephone Type"}
                    </span>
                    <svg
                      className={`w-5 h-5 text-gray-500 transform transition-transform ${
                        isTelephoneOpen ? "rotate-180" : ""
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
                  {isTelephoneOpen && (
                    <ul className="absolute z-10 w-full bg-white border border-gray-300 rounded-md mt-1 shadow-lg max-h-60 overflow-y-auto">
                      {["Mobile", "Landline", "Work"].map((option, index) => (
                        <li
                          key={index}
                          onClick={() => handleTelephoneSelect(option)}
                          className="p-4 text-gray-700 hover:bg-gray-100 cursor-pointer"
                        >
                          {option}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="telephoneNumber"
                  className="block font-medium mb-2"
                >
                  Telephone Number*
                </label>
                <div className="relative w-full p-4 bg-white h-[67px] flex items-center ">
                  <input
                    id="telephoneNumber"
                    type="tel"
                    placeholder="Enter Telephone Number"
                    className="w-full bg-transparent text-gray-700 outline-none"
                    value={telephoneNumber}
                    onChange={(e) => setTelephoneNumber(e.target.value)}
                  />
                </div>
              </div>

              {/* Income Type Section */}

              <div className="grid grid-cols-1 gap-4 col-span-3">
                {/* Email ID */}
                <div className="col-span-1">
                  <label
                    htmlFor="email"
                    className="block text-gray-700 font-medium mb-2"
                  >
                    Email ID*
                  </label>
                  <div className="relative w-full">
                    <input
                      id="email"
                      type="email"
                      placeholder="Enter Email"
                      className="w-full p-4 bg-white h-[67px] text-gray-700 "
                    />
                  </div>
                </div>
              </div>
            </form>
          </div>

          {/* Terms & Submit */}
          <div className="mb-6">
            <label className="flex items-center space-x-2">
              <input type="checkbox" className="h-4 w-4" />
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
              className="w-[500px] font-semibold text-[20px] bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] text-[#33315B] py-2 px-4 rounded hover:from-[#C69347] hover:via-[#F4DA99] hover:to-[#BA8F40] transition-all"
            >
              SUBMIT
            </button>
          </div>
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default CibilForm;
