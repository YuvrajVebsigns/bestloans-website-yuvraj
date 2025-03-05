import React, { useState } from "react";
import Calendar from "../../Components/Calendar";
import { authenticateApplicant } from "../../api/api";
import { toast } from "react-toastify";
import SEO from "../../Components/SEO";

const ApplyLoan = ({
  formData,
  onFormChange,
  applicantType,
  setApplicantType,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [rerender, setRerender] = useState(false);
  const [isMartialStatusOpen, setIsMartialStatusOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState("Loan Years");
  const [selectedOptionMartialStatus, setSelectedOptionMartialStatus] =
    useState("Martial Status");
  const [isMartialStatusOpenCoApplicant, setIsMartialStatusOpenCoApplicant] =
    useState(false);
  const [
    selectedOptionMartialStatusCoApplicant,
    setSelectedOptionMartialStatusCoApplicant,
  ] = useState("Select Marital Status");
  const [loading, setLoading] = useState(false);

  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [isCalendarOpenCoApplicant, setIsCalendarOpenCoApplicant] =
    useState(false);
  const [selectedDateCoApplicant, setSelectedDateCoApplicant] = useState(null);
  const [selectedState, setSelectedState] = useState("Select State");
  const [isDropdownOpenState, setIsDropdownOpenState] = useState(false);
  // const [applicantType, setApplicantType] = useState("justMe");
  const [isdCode, setIsdCode] = useState("+91");
  const [isGenderOpen, setIsGenderOpen] = useState(false);
  const [selectedOptionGender, setSelectedOptionGender] = useState("Gender");
  const [isCoApplicantGenderOpen, setIsCoApplicantGenderOpen] = useState(false);
  const [selectedOptionCoApplicantGender, setSelectedOptionCoApplicantGender] =
    useState("Gender");
  const [formDataApplicant, setFormDataApplicant] = useState({
    applicant_first_name: "",
    applicant_middle_name: "",
    applicant_last_name: "",
    applicant_gender: "",
    applicant_marital_status: "",
    dependent: "",
    applicant_father_first_name: "",
    applicant_father_middle_name: "",
    applicant_father_last_name: "",
    applicant_residence: "",
    applicant_DOB: "",
    applicant_qualification: "",
    applicant_pan_number: "",
    monthly_income: "",
    monthly_emi: "",
    loan_amount: "",
    bank_with_partner: "",
  });

  const [formDataCoApplicant, setFormDataCoApplicant] = useState({
    co_applicant_first_name: "",
    co_applicant_middle_name: "",
    co_applicant_last_name: "",
    co_applicant_gender: "",
    co_applicant_marital_status: "",
    co_applicant_relationship: "",
    co_applicant_father_first_name: "",
    co_applicant_father_middle_name: "",
    co_applicant_father_last_name: "",
    co_applicant_residence: "",
    co_applicant_DOB: "",
    co_applicant_qualification: "",
    co_applicant_pan_number: "",
    monthly_income: "",
    monthly_emi: "",
    co_applicant_mobile: "",
    co_applicant_isd_code: "+91",
    co_applicant_email: "",
  });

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
  const toggleDropdownCoApplicantGender = () =>
    setIsCoApplicantGenderOpen(!isCoApplicantGenderOpen);

  const handleStatusClickGender = (genderStatusOptions) => {
    setSelectedOptionGender(genderStatusOptions);
    setIsMartialStatusOpen(false);
  };
  const handleStatusClickCoApplicantGender = (
    genderStatusCoApplicantOptions
  ) => {
    setSelectedOptionCoApplicantGender(genderStatusCoApplicantOptions);
  };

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
  const handleDateSelectCoApplicant = (date) => {
    setSelectedDateCoApplicant(date);
    setIsCalendarOpenCoApplicant(false);
  };

  const formatDate = (date) => {
    if (!date) return "DD/MM/YYYY"; // Default placeholder

    let parsedDate;

    if (typeof date === "string") {
      const [year, month, day] = date.split("-").map(Number);
      parsedDate = new Date(year, month - 1, day);
    } else {
      parsedDate = new Date(date);
    }

    if (isNaN(parsedDate.getTime())) {
      console.error("Invalid date:", date);
      return "Invalid Date";
    }

    // ✅ Ensure IST is used
    const day = String(parsedDate.getDate()).padStart(2, "0");
    const month = String(parsedDate.getMonth() + 1).padStart(2, "0");
    const year = parsedDate.getFullYear();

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

  const handleISDChange = (e) => {
    let value = e.target.value;
    if (!value.startsWith("+91")) {
      value = "+91"; // Ensure the value always starts with +91
    }
    setIsdCode(value);
  };

  const toggleDropdownMartialCoApplicant = () => {
    setIsMartialStatusOpenCoApplicant(!isMartialStatusOpenCoApplicant);
  };

  const handleStatusClickCoApplicant = (status) => {
    setSelectedOptionMartialStatusCoApplicant(status);
    setIsMartialStatusOpenCoApplicant(false);
  };

  const handleInputChange = (e) => {
    let name, value;

    if (typeof e === "string") {
      name = "applicant_DOB";
      value = e;
    } else if (e?.target) {
      ({ name: name, value: value } = e.target);
    } else {
      console.error("handleInputChange received invalid input:", e);
      return;
    }

    setFormDataApplicant((prevData) => {
      const updatedData = { ...prevData, [name]: value };
      console.log("Updated Form Data:", updatedData);
      return updatedData;
    });

    setRerender((prev) => !prev); // Force UI update
    onFormChange({ [name]: value });
  };

  const handleCoApplicantInputChange = (e, setRerender, onFormChange) => {
    let name, value;

    if (typeof e === "string") {
      name = "co_applicant_DOB";
      value = e;
    } else if (e?.target) {
      ({ name: name, value: value } = e.target);
    } else {
      console.error("handleCoApplicantInputChange received invalid input:", e);
      return;
    }

    setFormDataCoApplicant((prevData) => {
      const updatedData = { ...prevData, [name]: value };
      console.log("Updated Co-Applicant Form Data:", updatedData);
      return updatedData;
    });
    console.log("Event Name:", name, "Value:", value);

    setRerender((prev) => !prev); // Force UI update
    onFormChange({ [name]: value });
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
      {/* <Header style={{ backgroundColor: "#ffffff", color: "black" }} /> */}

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
      <div className="flex flex-col justify-center items-center min-h-screen  bg-white">
        {/* Loan Details Section */}
        <div className="flex justify-center items-center mb-2 space-x-4 mt-10">
          <label className="flex items-center space-x-2">
            <input
              type="radio"
              name="applicantType"
              value="justMe"
              checked={applicantType === "justMe"}
              onChange={(e) => setApplicantType(e.target.value)}
              className="w-5 h-5 appearance-none border-2 border-[#33315B] rounded-full checked:bg-[#33315B] checked:border-[#33315B] cursor-pointer"
            />
            <span className="text-lg font-medium">Just Me</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="radio"
              name="applicantType"
              value="meAndCoApplicant"
              checked={applicantType === "meAndCoApplicant"}
              onChange={(e) => setApplicantType(e.target.value)}
              className="w-5 h-5 appearance-none border-2 border-[#33315B] rounded-full checked:bg-[#33315B] checked:border-[#33315B] cursor-pointer"
            />
            <span className="text-lg font-medium">Me & Co-Applicant</span>
          </label>
        </div>
        <div className="bg-gray-100 w-full max-w-[1100px] p-6 mt-10 mb-8">
          {/* Radio Buttons Section */}
          <h2 className="text-4xl font-semibold text-gray-800 mb-4">
            Applicant Details
          </h2>
          <div className="border mb-10"></div>
          <form className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Loan Amount */}
            <div className="col-span-1">
              <label
                htmlFor="applicant_first_name"
                className="block font-medium mb-2"
              >
                Applicant First Name*
              </label>
              <input
                id="applicant_first_name"
                type="text"
                name="applicant_first_name"
                placeholder="Enter First Name"
                value={formDataApplicant.applicant_first_name}
                onChange={handleInputChange}
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#BA8F40]"
              />
            </div>

            {/* Monthly Income */}
            <div className="col-span-1">
              <label
                htmlFor="applicant_middle_name"
                className="block font-medium mb-2"
              >
                Applicant Middle Name*
              </label>
              <input
                id="applicant_middle_name"
                type="text"
                name="applicant_middle_name"
                placeholder="Enter Middle Name"
                value={formDataApplicant?.applicant_middle_name || ""}
                onChange={handleInputChange}
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#BA8F40]"
              />
            </div>

            {/* Purpose of Loan */}
            <div className="col-span-1">
              <label
                htmlFor="applicant_last_name"
                className="block font-medium mb-2"
              >
                Applicant Last Name*
              </label>
              <input
                id="applicant_last_name"
                type="text"
                name="applicant_last_name"
                placeholder="Enter Last Name"
                value={formDataApplicant?.applicant_last_name || ""}
                onChange={handleInputChange}
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#BA8F40]"
              />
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
                  className="w-full p-4 bg-white h-[67px] cursor-pointer flex justify-between items-center border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                  onClick={() => setIsGenderOpen(!isGenderOpen)}
                >
                  <span className="text-gray-700">
                    {formDataApplicant?.applicant_gender || "Select Gender"}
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
                    {["MALE", "FEMALE", "OTHER"].map((gender, index) => (
                      <li
                        key={index}
                        onClick={() => {
                          handleInputChange({
                            target: { name: "applicant_gender", value: gender },
                          });
                          setIsGenderOpen(false); // Close dropdown after selection
                        }}
                        className="p-4 text-gray-700 hover:bg-gray-100 cursor-pointer"
                      >
                        {gender}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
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
                  className="w-full p-4 bg-white h-[67px] cursor-pointer flex justify-between items-center border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                  onClick={() => setIsMartialStatusOpen(!isMartialStatusOpen)}
                >
                  <span className="text-gray-700">
                    {formDataApplicant?.applicant_marital_status ||
                      "Select Marital Status"}
                  </span>
                  <svg
                    className={`w-5 h-5 text-gray-500 transform transition-transform ${
                      isMartialStatusOpen ? "rotate-180" : ""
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
                      "SINGLE",
                      "MARRIED",
                      "DIVORCED",
                      "WIDOWED",
                      "SEPARATED",
                      "ENGAGED",
                      "IN A RELATIONSHIP",
                    ].map((status, index) => (
                      <li
                        key={index}
                        onClick={() => {
                          handleInputChange({
                            target: {
                              name: "applicant_marital_status",
                              value: status,
                            },
                          });
                          setIsMartialStatusOpen(false); // Close dropdown after selection
                        }}
                        className="p-4 text-gray-700 hover:bg-gray-100 cursor-pointer"
                      >
                        {status}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="col-span-1">
              <label htmlFor="dependent" className="block font-medium mb-2">
                Number of Members Dependent*
              </label>
              <input
                id="dependent"
                type="number"
                name="dependent"
                placeholder="Members Dependent"
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                value={formDataApplicant?.dependent || ""}
                onChange={handleInputChange}
              />
            </div>

            <div className="col-span-1">
              <label
                htmlFor="fatherFirstName"
                className="block font-medium mb-2"
              >
                Applicant Father First Name*
              </label>
              <input
                id="fatherFirstName"
                type="text"
                name="applicant_father_first_name"
                placeholder="Enter Father First Name"
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                value={formDataApplicant?.applicant_father_first_name || ""}
                onChange={handleInputChange}
              />
            </div>

            <div className="col-span-1">
              <label
                htmlFor="fatherMiddleName"
                className="block font-medium mb-2"
              >
                Applicant Father Middle Name*
              </label>
              <input
                id="fatherMiddleName"
                type="text"
                name="applicant_father_middle_name"
                placeholder="Enter Father Middle Name"
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                value={formDataApplicant?.applicant_father_middle_name || ""}
                onChange={handleInputChange}
              />
            </div>

            <div className="col-span-1">
              <label
                htmlFor="fatherLastName"
                className="block font-medium mb-2"
              >
                Applicant Father Last Name*
              </label>
              <input
                id="fatherLastName"
                type="text"
                name="applicant_father_last_name"
                placeholder="Enter Father Last Name"
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                value={formDataApplicant?.applicant_father_last_name || ""}
                onChange={handleInputChange}
              />
            </div>

            <div className="col-span-1">
              <label htmlFor="residence" className="block font-medium mb-2">
                Applicant Residence (Nationality)*
              </label>
              <input
                id="residence"
                type="text"
                name="applicant_residence"
                placeholder="Enter Residence (Nationality)"
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                value={formDataApplicant?.applicant_residence || ""}
                onChange={handleInputChange}
              />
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
                  className="w-full p-4 bg-white h-[67px] cursor-pointer flex justify-between items-center border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                  onClick={() => setIsCalendarOpen(!isCalendarOpen)}
                >
                  <span className="text-gray-700">
                    {console.log(
                      "Formatted Date Debug:",
                      formDataApplicant?.applicant_DOB,
                      "->",
                      formatDate(formDataApplicant?.applicant_DOB)
                    )}
                    {formDataApplicant?.applicant_DOB
                      ? formatDate(formDataApplicant.applicant_DOB)
                      : "DD/MM/YYYY"}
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
                  <div className="absolute z-10 top-full left-0 w-full mt-2 bg-white border border-gray-300 rounded-md shadow-lg">
                    <Calendar
                      onDateSelect={(formattedDate) => {
                        handleInputChange(formattedDate); // Just pass the date directly
                        setIsCalendarOpen(false);
                      }}
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="col-span-1">
              <label
                htmlFor="applicantQualification"
                className="block font-medium mb-2"
              >
                Applicant Qualification*
              </label>
              <input
                id="applicantQualification"
                type="text"
                name="applicant_qualification"
                placeholder="Enter Qualification"
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                value={formDataApplicant?.applicant_qualification || ""}
                onChange={handleInputChange}
              />
            </div>

            <div className="col-span-1">
              <label htmlFor="applicantPAN" className="block font-medium mb-2">
                Applicant PAN Number*
              </label>
              <input
                id="applicantPAN"
                type="text"
                name="applicant_pan_number"
                placeholder="Enter PAN Number"
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40] uppercase"
                value={formDataApplicant?.applicant_pan_number || ""}
                onChange={handleInputChange}
                maxLength={10}
                pattern="[A-Z]{5}[0-9]{4}[A-Z]{1}"
                title="PAN should be in the format ABCDE1234F"
              />
            </div>

            <div className="col-span-1">
              <label
                htmlFor="applicantMonthlyIncome"
                className="block font-medium mb-2"
              >
                Applicant Monthly Income*
              </label>
              <input
                id="applicantMonthlyIncome"
                type="text"
                name="monthly_income"
                placeholder="Enter Monthly Income"
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40] appearance-none"
                value={formDataApplicant?.monthly_income || ""}
                onChange={handleInputChange}
                min="0"
              />
            </div>

            <div className="col-span-1">
              <label
                htmlFor="applicantMonthlyEMI"
                className="block font-medium mb-2"
              >
                Applicant Monthly EMI*
              </label>
              <input
                id="applicantMonthlyEMI"
                type="text"
                name="monthly_emi"
                placeholder="Enter Monthly EMI"
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40] appearance-none"
                value={formDataApplicant?.monthly_emi || ""}
                onChange={handleInputChange}
                min="0"
              />
            </div>

            <div className="col-span-1">
              <label
                htmlFor="loanAmountRequired"
                className="block font-medium mb-2"
              >
                Loan Amount Required*
              </label>
              <input
                id="loanAmountRequired"
                type="number"
                name="loan_amount"
                placeholder="Enter Loan Amount Required"
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40] appearance-none"
                value={formDataApplicant?.loan_amount || ""}
                onChange={handleInputChange} // Uses the centralized function
                min="0"
              />
            </div>

            <div className="col-span-1">
              <label
                htmlFor="bankWithPartner"
                className="block font-medium mb-2"
              >
                Partnered Bank*
              </label>
              <input
                id="bankWithPartner"
                type="text"
                name="bank_with_partner"
                placeholder="Enter Partnered Bank"
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40] appearance-none"
                value={formDataApplicant?.bank_with_partner || ""}
                onChange={handleInputChange} // Uses the centralized function
              />
            </div>
          </form>
        </div>

        {/* Co-Applicant Section */}
        {applicantType === "meAndCoApplicant" && (
          <div className="bg-gray-100 w-full max-w-[1100px] p-6 mt-10 mb-8">
            {/* Radio Buttons Section */}
            <h2 className="text-4xl font-semibold text-gray-800 mb-4">
              Co-Applicant Details
            </h2>
            <div className="border mb-10"></div>
            <form className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Loan Amount */}
              <div className="col-span-1">
                <label htmlFor="loanAmount" className="block font-medium mb-2">
                  Co-Applicant First Name*
                </label>
                <input
                  id="co_applicant_first_name"
                  type="text"
                  name="co_applicant_first_name"
                  value={formDataCoApplicant.co_applicant_first_name}
                  placeholder="Enter First Name"
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40] appearance-none"
                  onChange={(e) =>
                    handleCoApplicantInputChange(e, setRerender, onFormChange)
                  }
                />
              </div>

              {/* Monthly Income */}
              <div className="col-span-1">
                <label
                  htmlFor="co_applicant_middle_name"
                  className="block font-medium mb-2"
                >
                  Co-Applicant Middle Name*
                </label>
                <input
                  id="co_applicant_middle_name"
                  type="text"
                  name="co_applicant_middle_name"
                  value={formDataCoApplicant.co_applicant_middle_name}
                  placeholder="Enter Middle Name"
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40] appearance-none"
                  onChange={(e) =>
                    handleCoApplicantInputChange(e, setRerender, onFormChange)
                  }
                />
              </div>

              {/* Purpose of Loan */}
              <div className="col-span-1">
                <label
                  htmlFor="co_applicant_last_name"
                  className="block font-medium mb-2"
                >
                  Co-Applicant Last Name*
                </label>
                <input
                  id="co_applicant_last_name"
                  type="text"
                  name="co_applicant_last_name"
                  value={formDataCoApplicant.co_applicant_last_name}
                  placeholder="Enter Last Name"
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40] appearance-none"
                  onChange={(e) =>
                    handleCoApplicantInputChange(e, setRerender, onFormChange)
                  }
                />
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="co_applicant_isd_code"
                  className="block font-medium mb-2"
                >
                  Co-Applicant ISD Code*
                </label>
                <input
                  id="co_applicant_isd_code"
                  type="text"
                  name="co_applicant_isd_code"
                  value={formDataCoApplicant.co_applicant_isd_code}
                  onChange={(e) =>
                    handleCoApplicantInputChange(e, setRerender, onFormChange)
                  }
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40] appearance-none"
                  disabled
                />
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="co_applicant_mobile"
                  className="block font-medium mb-2"
                >
                  Co-Applicant Mobile Number*
                </label>
                <input
                  id="co_applicant_mobile"
                  type="number"
                  name="co_applicant_mobile"
                  value={formDataCoApplicant.co_applicant_mobile}
                  placeholder="Enter Mobile Number"
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40] appearance-none"
                  onChange={(e) =>
                    handleCoApplicantInputChange(e, setRerender, onFormChange)
                  }
                />
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="co_applicant_email"
                  className="block font-medium mb-2"
                >
                  Co-Applicant Email*
                </label>
                <input
                  id="co_applicant_email"
                  type="email"
                  name="co_applicant_email"
                  value={formDataCoApplicant.co_applicant_email}
                  placeholder="Enter Email"
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40] appearance-none"
                  onChange={(e) =>
                    handleCoApplicantInputChange(e, setRerender, onFormChange)
                  }
                />
              </div>

              {/* Gender */}

              <div className="col-span-1">
                <label
                  htmlFor="co_applicant_gender"
                  className="block text-gray-700 font-medium mb-2"
                >
                  Gender*
                </label>
                <div className="relative w-full">
                  <div
                    className="w-full p-4 bg-white h-[67px] cursor-pointer flex justify-between items-center border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                    onClick={toggleDropdownCoApplicantGender}
                  >
                    <span className="text-gray-700">
                      {formDataCoApplicant.co_applicant_gender ||
                        "Select Gender"}
                    </span>
                    <svg
                      className={`w-5 h-5 text-gray-500 transform transition-transform ${
                        isCoApplicantGenderOpen ? "rotate-180" : ""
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

                  {isCoApplicantGenderOpen && (
                    <ul className="absolute z-10 w-full bg-white border border-gray-300 rounded-md mt-1 shadow-lg max-h-60 overflow-y-auto">
                      {["MALE", "FEMALE", "OTHER"].map((gender, index) => (
                        <li
                          key={index}
                          onClick={() => {
                            handleCoApplicantInputChange(
                              {
                                target: {
                                  name: "co_applicant_gender",
                                  value: gender,
                                },
                              },
                              setRerender,
                              onFormChange
                            );
                            setIsCoApplicantGenderOpen(false); // Close dropdown after selection
                          }}
                          className="p-4 text-gray-700 hover:bg-gray-100 cursor-pointer"
                        >
                          {gender}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Marital Status */}
              <div className="col-span-1">
                <label
                  htmlFor="maritalStatusCoApplicant"
                  className="block text-gray-700 font-medium mb-2"
                >
                  Co-Applicant Marital Status*
                </label>
                <div className="relative w-full">
                  {/* Dropdown Header */}
                  <div
                    className="w-full p-4 bg-white h-[67px] cursor-pointer flex justify-between items-center border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                    onClick={() =>
                      setIsMartialStatusOpenCoApplicant(
                        !isMartialStatusOpenCoApplicant
                      )
                    }
                  >
                    <span className="text-gray-700">
                      {formDataCoApplicant?.co_applicant_marital_status ||
                        "Select Marital Status"}
                    </span>
                    <svg
                      className={`w-5 h-5 text-gray-500 transform transition-transform ${
                        isMartialStatusOpenCoApplicant ? "rotate-180" : ""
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
                  {isMartialStatusOpenCoApplicant && (
                    <ul className="absolute z-10 w-full bg-white border border-gray-300 rounded-md mt-1 shadow-lg max-h-60 overflow-y-auto">
                      {[
                        "SINGLE",
                        "MARRIED",
                        "DIVORCED",
                        "WIDOWED",
                        "SEPARATED",
                        "ENGAGED",
                        "IN A RELATIONSHIP",
                      ].map((status, index) => (
                        <li
                          key={index}
                          onClick={() => {
                            handleCoApplicantInputChange(
                              {
                                target: {
                                  name: "co_applicant_marital_status",
                                  value: status,
                                },
                              },
                              setRerender,
                              onFormChange
                            );
                            setIsMartialStatusOpenCoApplicant(false); // Close dropdown after selection
                          }}
                          className="p-4 text-gray-700 hover:bg-gray-100 cursor-pointer"
                        >
                          {status}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="coApplicantRelation"
                  className="block font-medium mb-2"
                >
                  Co-Applicant Relation With You*
                </label>
                <input
                  id="coApplicantRelation"
                  name="co_applicant_relationship"
                  type="text"
                  placeholder="Enter Relation (e.g., Spouse, Parent, Sibling)"
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                  value={formDataCoApplicant?.co_applicant_relationship || ""}
                  onChange={(e) =>
                    handleCoApplicantInputChange(e, setRerender, onFormChange)
                  }
                />
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="co_applicant_father_first_name"
                  className="block font-medium mb-2"
                >
                  Co-Applicant Father First Name*
                </label>
                <input
                  id="co_applicant_father_first_name"
                  type="text"
                  name="co_applicant_father_first_name"
                  value={formDataCoApplicant.co_applicant_father_first_name}
                  placeholder="Enter Father First Name"
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40] appearance-none"
                  onChange={(e) =>
                    handleCoApplicantInputChange(e, setRerender, onFormChange)
                  }
                />
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="co_applicant_father_middle_name"
                  className="block font-medium mb-2"
                >
                  Co-Applicant Father Middle Name*
                </label>
                <input
                  id="co_applicant_father_middle_name"
                  type="text"
                  name="co_applicant_father_middle_name"
                  value={formDataCoApplicant.co_applicant_father_middle_name}
                  placeholder="Enter Father Middle Name"
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40] appearance-none"
                  onChange={(e) =>
                    handleCoApplicantInputChange(e, setRerender, onFormChange)
                  }
                />
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="co_applicant_father_last_name"
                  className="block font-medium mb-2"
                >
                  Co-Applicant Father Last Name*
                </label>
                <input
                  id="co_applicant_father_last_name"
                  type="text"
                  name="co_applicant_father_last_name"
                  value={formDataCoApplicant.co_applicant_father_last_name}
                  placeholder="Enter Father Last Name"
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40] appearance-none"
                  onChange={(e) =>
                    handleCoApplicantInputChange(e, setRerender, onFormChange)
                  }
                />
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="co_applicant_residence"
                  className="block font-medium mb-2"
                >
                  Co-Applicant Residence (Nationality)*
                </label>
                <input
                  id="co_applicant_residence"
                  type="text"
                  name="co_applicant_residence"
                  value={formDataCoApplicant.co_applicant_residence}
                  placeholder="Enter Residence (Nationality)"
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40] appearance-none"
                  onChange={(e) =>
                    handleCoApplicantInputChange(e, setRerender, onFormChange)
                  }
                />
              </div>

              {/* Birth Date */}
              <div className="col-span-1">
                <label
                  htmlFor="birthDateCoApplicant"
                  className="block font-medium mb-2"
                >
                  Co-Applicant Birth Date*
                </label>
                <div className="relative w-full">
                  {/* Input Field to Trigger Calendar */}
                  <div
                    className="w-full p-4 bg-white h-[67px] cursor-pointer flex justify-between items-center border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                    onClick={() =>
                      setIsCalendarOpenCoApplicant(!isCalendarOpenCoApplicant)
                    }
                  >
                    <span className="text-gray-700">
                      {console.log(
                        "Co-Applicant DOB Debug:",
                        formDataCoApplicant?.co_applicant_DOB,
                        "->",
                        formatDate(formDataCoApplicant?.co_applicant_DOB)
                      )}
                      {formDataCoApplicant?.co_applicant_DOB
                        ? formatDate(formDataCoApplicant.co_applicant_DOB)
                        : "DD/MM/YYYY"}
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
                  {isCalendarOpenCoApplicant && (
                    <div className="absolute z-10 top-full left-0 w-full mt-2 bg-white border border-gray-300 rounded-md shadow-lg">
                      <Calendar
                        onDateSelect={(formattedDate) => {
                          handleCoApplicantInputChange(
                            {
                              target: {
                                name: "co_applicant_DOB",
                                value: formattedDate,
                              },
                            },
                            setRerender,
                            onFormChange
                          );
                          setIsCalendarOpenCoApplicant(false);
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="coApplicantQualification"
                  className="block font-medium mb-2"
                >
                  Co-Applicant Qualification*
                </label>
                <input
                  id="coApplicantQualification"
                  type="text"
                  name="co_applicant_qualification"
                  placeholder="Enter Qualification"
                  value={formDataCoApplicant?.co_applicant_qualification || ""}
                  onChange={(e) =>
                    handleCoApplicantInputChange(e, setRerender, onFormChange)
                  }
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                />
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="co_applicant_pan_number"
                  className="block font-medium mb-2"
                >
                  Co-Applicant PAN Number*
                </label>
                <input
                  id="co_applicant_pan_number"
                  name="co_applicant_pan_number"
                  type="text"
                  placeholder="Enter PAN Number"
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                  value={formDataCoApplicant?.co_applicant_pan_number || ""}
                  onChange={(e) =>
                    handleCoApplicantInputChange(e, setRerender, onFormChange)
                  }
                />
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="coApplicantMonthlyIncome"
                  className="block font-medium mb-2"
                >
                  Co-Applicant Monthly Income*
                </label>
                <input
                  id="coApplicantMonthlyIncome"
                  name="monthly_income"
                  type="number"
                  placeholder="Enter Monthly Income"
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                  value={formDataCoApplicant?.monthly_income || ""}
                  onChange={(e) =>
                    handleCoApplicantInputChange(e, setRerender, onFormChange)
                  }
                  min="0"
                />
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="coApplicantMonthlyEMI"
                  className="block font-medium mb-2"
                >
                  Co-Applicant Monthly EMI*
                </label>
                <input
                  id="coApplicantMonthlyEMI"
                  name="monthly_emi"
                  type="number"
                  placeholder="Enter Monthly EMI"
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                  value={formDataCoApplicant?.monthly_emi || ""}
                  onChange={(e) =>
                    handleCoApplicantInputChange(e, setRerender, onFormChange)
                  }
                  min="0"
                />
              </div>

              {/* <div className="col-span-1">
                <label htmlFor="loanAmount" className="block font-medium mb-2">
                  Loan Amount Required*
                </label>
                <input
                  id="loanAmount"
                  type="number"
                  placeholder="Enter Loan Amount Required"
                  className="w-full bg-white text-gray-700 h-[67px] px-4"
                />
              </div> */}

              {/* <div className="col-span-1">
                <label htmlFor="loanAmount" className="block font-medium mb-2">
                  Partnered Bank*
                </label>
                <input
                  id="loanAmount"
                  type="text"
                  placeholder="Enter Partnered Bank"
                  className="w-full bg-white text-gray-700 h-[67px] px-4"
                />
              </div> */}
            </form>
          </div>
        )}

        {/* <div className="flex justify-start w-full max-w-[1100px] mb-10">
          <button
            onClick={handleSubmit} // ✅ Call the function instead of referencing it
            className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] gap-[4px] text-[#33315B] px-6 py-2 font-semibold hover:bg-gradient-to-r hover:from-[#C69347] hover:via-[#F4DA99] hover:to-[#BA8F40] h-[55px] w-[198px] flex items-center justify-evenly space-x-2"
          >
            <span className="text-[16px] uppercase">Submit</span>
          </button>
        </div> */}
      </div>

      {/* <Footer /> */}
    </div>
  );
};

export default ApplyLoan;
