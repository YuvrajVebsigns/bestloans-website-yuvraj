import React, { useState } from "react";
import Calendar from "../../Components/Calendar";
import { authenticateApplicant } from "../../api/api";
import { toast } from "react-toastify";
import SEO from "../../Components/SEO";

const EmploymentSection = ({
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

  //   Employment Section
  const [isOccupationOpen, setIsOccupationOpen] = useState(false);
  const [isCoApplicantOccupationOpen, setIsCoApplicantOccupationOpen] =
    useState(false);
  const [isAddressTypeCategoryOpen, setIsAddressTypeCategoryOpen] =
    useState(false);
  const [isCoApplicantAddressTypeOpen, setIsCoApplicantAddressTypeOpen] =
    useState(false);
  const [
    isCoApplicantAddressTypeCategoryOpen,
    setIsCoApplicantAddressTypeCategoryOpen,
  ] = useState(false);

  const [selectedOptionCoApplicantGender, setSelectedOptionCoApplicantGender] =
    useState("Gender");
  const [formDataApplicant, setFormDataApplicant] = useState({
    occupation: "",
    employer_name: "",
    designation: "",
    department: "",
    retirement_age: "",
    employer_phone: "",
    employer_email: "",
    total_experince: "",
    unit_no: "",
    building_name: "",
    road: "",
    city: "",
    district: "",
    state: "",
    country: "",
    pincode: "",
  });

  const [formDataCoApplicant, setFormDataCoApplicant] = useState({
    occupation: "",
    employer_name: "",
    designation: "",
    department: "",
    retirement_age: "",
    employer_phone: "",
    employer_email: "",
    total_experince: "",
    unit_no: "",
    building_name: "",
    road: "",
    city: "",
    district: "",
    state: "",
    country: "",
    pincode: "",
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
          <h2 className="text-4xl font-semibold text-gray-800 mb-4">
            Applicant Employment Details
          </h2>
          <div className="border mb-10"></div>
          <form className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="col-span-1">
              <label htmlFor="occupation" className="block font-medium mb-2">
                Applicant Occupation*
              </label>
              <div className="relative w-full">
                <div
                  className="w-full p-4 bg-white h-[67px] cursor-pointer flex justify-between items-center border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                  onClick={() => setIsOccupationOpen(!isOccupationOpen)}
                >
                  <span className="text-gray-700">
                    {formDataApplicant?.occupation || "Select Occupation"}
                  </span>
                  <svg
                    className={`w-5 h-5 text-gray-500 transform transition-transform ${
                      isOccupationOpen ? "rotate-180" : ""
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

                {isOccupationOpen && (
                  <ul className="absolute z-10 w-full bg-white border border-gray-300 rounded-md mt-1 shadow-lg max-h-60 overflow-y-auto">
                    {[
                      "Salaried",
                      "Self-Employed",
                      "Business Owner",
                      "Freelancer",
                      "Retired",
                      "Unemployed",
                    ].map((occupation, index) => (
                      <li
                        key={index}
                        onClick={() => {
                          handleInputChange({
                            target: {
                              name: "occupation",
                              value: occupation,
                            },
                          });
                          setIsOccupationOpen(false);
                        }}
                        className="p-4 text-gray-700 hover:bg-gray-100 cursor-pointer"
                      >
                        {occupation}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="col-span-1">
              <label htmlFor="employer_name" className="block font-medium mb-2">
                Employer Name (Company)*
              </label>
              <input
                id="employer_name"
                type="text"
                name="employer_name"
                placeholder="Enter Employer Name"
                value={formDataApplicant?.employer_name || ""}
                onChange={handleInputChange}
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#BA8F40]"
              />
            </div>

            <div className="col-span-1">
              <label htmlFor="designation" className="block font-medium mb-2">
                Applicant Designation*
              </label>
              <input
                id="designation"
                type="text"
                name="designation"
                placeholder="Enter Designation"
                value={formDataApplicant?.designation || ""}
                onChange={handleInputChange}
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#BA8F40]"
              />
            </div>

            <div className="col-span-1">
              <label htmlFor="department" className="block font-medium mb-2">
                Applicant Department*
              </label>
              <input
                id="department"
                type="text"
                name="department"
                placeholder="Enter Department"
                value={formDataApplicant?.department || ""}
                onChange={handleInputChange}
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#BA8F40]"
              />
            </div>

            <div className="col-span-1">
              <label
                htmlFor="retirement_age"
                className="block font-medium mb-2"
              >
                Applicant Retirement Age*
              </label>
              <input
                id="retirement_age"
                type="number"
                name="retirement_age"
                placeholder="Enter Retirement Age"
                value={formDataApplicant?.retirement_age || ""}
                onChange={handleInputChange}
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#BA8F40]"
              />
            </div>

            <div className="col-span-1">
              <label
                htmlFor="employer_phone"
                className="block font-medium mb-2"
              >
                Applicant Employer Phone*
              </label>
              <input
                id="employer_phone"
                type="tel"
                name="employer_phone"
                placeholder="Enter Employer Phone Number"
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                value={formDataApplicant?.employer_phone || ""}
                onChange={handleInputChange}
              />
            </div>

            <div className="col-span-1">
              <label
                htmlFor="employer_email"
                className="block font-medium mb-2"
              >
                Applicant Employer Email*
              </label>
              <input
                id="employer_email"
                type="email"
                name="employer_email"
                placeholder="Enter Employer Email"
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                value={formDataApplicant?.employer_email || ""}
                onChange={handleInputChange}
              />
            </div>

            <div className="col-span-1">
              <label
                htmlFor="total_experince"
                className="block font-medium mb-2"
              >
                Applicant Work Experience (Years)*
              </label>
              <input
                id="total_experince"
                type="number"
                name="total_experince"
                placeholder="Enter Work Experience in Years"
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                value={formDataApplicant?.total_experince || ""}
                onChange={handleInputChange}
              />
            </div>

            <div className="col-span-1">
              <label htmlFor="unit_no" className="block font-medium mb-2">
                Applicant Unit Number*
              </label>
              <input
                id="unit_no"
                type="text"
                name="unit_no"
                placeholder="Enter Unit Number"
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                value={formDataApplicant?.unit_no || ""}
                onChange={handleInputChange}
              />
            </div>

            <div className="col-span-1">
              <label htmlFor="building_name" className="block font-medium mb-2">
                Applicant Employer Building Name*
              </label>
              <input
                id="building_name"
                type="text"
                name="building_name"
                placeholder="Enter Building Name"
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                value={formDataApplicant?.building_name || ""}
                onChange={handleInputChange}
              />
            </div>
            <div className="col-span-1">
              <label htmlFor="road" className="block font-medium mb-2">
                Applicant Employer Road*
              </label>
              <input
                id="road"
                type="text"
                name="road"
                placeholder="Enter Road Name"
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                value={formDataApplicant?.road || ""}
                onChange={handleInputChange}
              />
            </div>
            <div className="col-span-1">
              <label htmlFor="city" className="block font-medium mb-2">
                Applicant Employer City*
              </label>
              <input
                id="city"
                type="text"
                name="city"
                placeholder="Enter City"
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                value={formDataApplicant?.city || ""}
                onChange={handleInputChange}
              />
            </div>
            <div className="col-span-1">
              <label htmlFor="district" className="block font-medium mb-2">
                Applicant Employer District*
              </label>
              <input
                id="district"
                type="text"
                name="district"
                placeholder="Enter District"
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                value={formDataApplicant?.district || ""}
                onChange={handleInputChange}
              />
            </div>
            <div className="col-span-1">
              <label htmlFor="state" className="block font-medium mb-2">
                Applicant Employer State*
              </label>
              <input
                id="state"
                type="text"
                name="state"
                placeholder="Enter State"
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                value={formDataApplicant?.state || ""}
                onChange={handleInputChange}
              />
            </div>
            <div className="col-span-1">
              <label htmlFor="country" className="block font-medium mb-2">
                Applicant Employer Country*
              </label>
              <input
                id="country"
                type="text"
                name="country"
                placeholder="Enter Country"
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                value={formDataApplicant?.country || ""}
                onChange={handleInputChange}
              />
            </div>
            <div className="col-span-1">
              <label htmlFor="pincode" className="block font-medium mb-2">
                Applicant Employer Pin Code*
              </label>
              <input
                id="pincode"
                type="number"
                name="pincode"
                placeholder="Enter Pin Code"
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                value={formDataApplicant?.pincode || ""}
                onChange={handleInputChange}
              />
            </div>
          </form>
        </div>

        {/* Co-Applicant Section */}
        {applicantType === "meAndCoApplicant" && (
          <div className="bg-gray-100 w-full max-w-[1100px] p-6 mt-10 mb-8">
            <h2 className="text-4xl font-semibold text-gray-800 mb-4">
              Co-Applicant Employment Details
            </h2>
            <div className="border mb-10"></div>
            <form className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="col-span-1">
                <label
                  htmlFor="coApplicantOccupation"
                  className="block font-medium mb-2"
                >
                  Co-Applicant Occupation*
                </label>
                <div className="relative w-full">
                  <div
                    className="w-full p-4 bg-white h-[67px] cursor-pointer flex justify-between items-center border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                    onClick={() =>
                      setIsCoApplicantOccupationOpen(
                        !isCoApplicantOccupationOpen
                      )
                    }
                  >
                    <span className="text-gray-700">
                      {formDataCoApplicant?.occupation || "Select Occupation"}
                    </span>
                    <svg
                      className={`w-5 h-5 text-gray-500 transform transition-transform ${
                        isCoApplicantOccupationOpen ? "rotate-180" : ""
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

                  {isCoApplicantOccupationOpen && (
                    <ul className="absolute z-10 w-full bg-white border border-gray-300 rounded-md mt-1 shadow-lg max-h-60 overflow-y-auto">
                      {[
                        "Salaried",
                        "Self-Employed",
                        "Business Owner",
                        "Freelancer",
                        "Retired",
                        "Unemployed",
                      ].map((occupation, index) => (
                        <li
                          key={index}
                          onClick={() => {
                            handleCoApplicantInputChange({
                              target: {
                                name: "occupation",
                                value: occupation,
                              },
                            });
                            setIsCoApplicantOccupationOpen(false);
                          }}
                          className="p-4 text-gray-700 hover:bg-gray-100 cursor-pointer"
                        >
                          {occupation}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="coApplicantEmployerName"
                  className="block font-medium mb-2"
                >
                  Co-Applicant Employer Name*
                </label>
                <input
                  id="coApplicantEmployerName"
                  type="text"
                  name="employer_name"
                  placeholder="Enter (Company/Organization) Name"
                  value={formDataCoApplicant?.employer_name || ""}
                  onChange={handleCoApplicantInputChange}
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#BA8F40]"
                />
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="coApplicantDesignation"
                  className="block font-medium mb-2"
                >
                  Co-Applicant Designation*
                </label>
                <input
                  id="coApplicantDesignation"
                  type="text"
                  name="designation"
                  placeholder="Enter Designation"
                  value={formDataCoApplicant?.designation || ""}
                  onChange={handleCoApplicantInputChange}
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#BA8F40]"
                />
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="coApplicantDepartment"
                  className="block font-medium mb-2"
                >
                  Co-Applicant Department*
                </label>
                <input
                  id="coApplicantDepartment"
                  type="text"
                  name="department"
                  placeholder="Enter Department"
                  value={formDataCoApplicant?.department || ""}
                  onChange={handleCoApplicantInputChange}
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#BA8F40]"
                />
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="coApplicantRetirementAge"
                  className="block font-medium mb-2"
                >
                  Co-Applicant Retirement Age*
                </label>
                <input
                  id="coApplicantRetirementAge"
                  type="number"
                  name="retirement_age"
                  placeholder="Enter Retirement Age"
                  value={formDataCoApplicant?.retirement_age || ""}
                  onChange={handleCoApplicantInputChange}
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#BA8F40]"
                />
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="coApplicantEmployerPhone"
                  className="block font-medium mb-2"
                >
                  Co-Applicant Employer Phone*
                </label>
                <input
                  id="coApplicantEmployerPhone"
                  type="tel"
                  name="employer_phone"
                  placeholder="Enter Employer Phone Number"
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                  value={formDataCoApplicant?.employer_phone || ""}
                  onChange={handleCoApplicantInputChange}
                />
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="coApplicantEmployerEmail"
                  className="block font-medium mb-2"
                >
                  Co-Applicant Employer Email*
                </label>
                <input
                  id="coApplicantEmployerEmail"
                  type="email"
                  name="employer_email"
                  placeholder="Enter Employer Email"
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                  value={formDataCoApplicant?.employer_email || ""}
                  onChange={handleCoApplicantInputChange}
                />
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="coApplicantWorkExperience"
                  className="block font-medium mb-2"
                >
                  Co-Applicant Work Experience (Years)*
                </label>
                <input
                  id="coApplicantWorkExperience"
                  type="number"
                  name="total_experince"
                  placeholder="Enter Work Experience in Years"
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                  value={formDataCoApplicant?.total_experince || ""}
                  onChange={handleCoApplicantInputChange}
                />
              </div>

              <div className="col-span-1">
                <label htmlFor="unit_no" className="block font-medium mb-2">
                  Co-Applicant Unit Number*
                </label>
                <input
                  id="unit_no"
                  type="text"
                  name="unit_no"
                  placeholder="Enter Unit Number"
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                  value={formDataCoApplicant?.unit_no || ""}
                  onChange={handleCoApplicantInputChange}
                />
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="building_name"
                  className="block font-medium mb-2"
                >
                  Employer Building Name*
                </label>
                <input
                  id="building_name"
                  type="text"
                  name="building_name"
                  placeholder="Enter Employer Building Name"
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                  value={formDataCoApplicant?.building_name || ""}
                  onChange={handleCoApplicantInputChange}
                />
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="road"
                  className="block font-medium mb-2"
                >
                  Employer Road Name*
                </label>
                <input
                  id="road"
                  type="text"
                  name="road"
                  placeholder="Enter Employer Road Name"
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                  value={formDataCoApplicant?.road || ""}
                  onChange={handleCoApplicantInputChange}
                />
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="city"
                  className="block font-medium mb-2"
                >
                  Employer City*
                </label>
                <input
                  id="city"
                  type="text"
                  name="city"
                  placeholder="Enter Employer City"
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                  value={formDataCoApplicant?.city || ""}
                  onChange={handleCoApplicantInputChange}
                />
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="district"
                  className="block font-medium mb-2"
                >
                  Employer District*
                </label>
                <input
                  id="district"
                  type="text"
                  name="district"
                  placeholder="Enter Employer District"
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                  value={formDataCoApplicant?.district || ""}
                  onChange={handleCoApplicantInputChange}
                />
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="state"
                  className="block font-medium mb-2"
                >
                  Employer State*
                </label>
                <input
                  id="state"
                  type="text"
                  name="state"
                  placeholder="Enter Employer State"
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                  value={formDataCoApplicant?.state || ""}
                  onChange={handleCoApplicantInputChange}
                />
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="country"
                  className="block font-medium mb-2"
                >
                  Employer Country*
                </label>
                <input
                  id="country"
                  type="text"
                  name="country"
                  placeholder="Enter Employer Country"
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                  value={formDataCoApplicant?.country || ""}
                  onChange={handleCoApplicantInputChange}
                />
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="pincode"
                  className="block font-medium mb-2"
                >
                  Employer Pin Code*
                </label>
                <input
                  id="pincode"
                  type="number"
                  name="pincode"
                  placeholder="Enter Employer Pin Code"
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                  value={formDataCoApplicant?.pincode || ""}
                  onChange={handleCoApplicantInputChange}
                />
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmploymentSection;
