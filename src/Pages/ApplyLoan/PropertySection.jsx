import React, { useState } from "react";
import Calendar from "../../Components/Calendar";
import { authenticateApplicant } from "../../api/api";
import { toast } from "react-toastify";
import SEO from "../../Components/SEO";

const PropertySection = ({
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

  //   Bank Section
  const [isBankTypeOpen, setIsBankTypeOpen] = useState(false);

  const [isCoApplicantBankTypeOpen, setIsCoApplicantBankTypeOpen] =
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
    property_location: "",
    builder_name: "",
    property_name: "",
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
            Applicant Property Details
          </h2>
          <div className="border mb-10"></div>
          <form className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="col-span-1">
              <label
                htmlFor="property_location"
                className="block font-medium mb-2"
              >
                Applicant Property Location*
              </label>
              <input
                id="property_location"
                type="text"
                name="property_location"
                placeholder="Enter Property Location"
                value={formDataApplicant?.property_location || ""}
                onChange={handleInputChange}
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#BA8F40]"
              />
            </div>

            <div className="col-span-1">
              <label htmlFor="builder_name" className="block font-medium mb-2">
                Applicant Builder Name*
              </label>
              <input
                id="builder_name"
                type="text"
                name="builder_name"
                placeholder="Enter Builder Name"
                value={formDataApplicant?.builder_name || ""}
                onChange={handleInputChange}
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#BA8F40]"
              />
            </div>

            <div className="col-span-1">
              <label htmlFor="property_name" className="block font-medium mb-2">
                Applicant Property Name*
              </label>
              <input
                id="property_name"
                type="text"
                name="property_name"
                placeholder="Enter Property Name"
                value={formDataApplicant?.property_name || ""}
                onChange={handleInputChange}
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#BA8F40]"
              />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PropertySection;
