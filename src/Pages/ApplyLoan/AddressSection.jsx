import React, { useState } from "react";
import Calendar from "../../Components/Calendar";
import { authenticateApplicant } from "../../api/api";
import { toast } from "react-toastify";

const AddressSection = ({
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

  //   Address Section
  const [isAddressTypeOpen, setIsAddressTypeOpen] = useState(false);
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
    address_type: "",
    address_type_category: "",
    building_name: "",
    city: "",
    country: "",
    district: "",
    flat_door_no: "",
    pin_code: "",
    road: "",
    state: "",
  });

  const [formDataCoApplicant, setFormDataCoApplicant] = useState({
    address_type: "",
    address_type_category: "",
    building_name: "",
    city: "",
    country: "",
    district: "",
    flat_door_no: "",
    pin_code: "",
    road: "",
    state: "",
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
            Applicant Address Details
          </h2>
          <div className="border mb-10"></div>
          <form className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="col-span-1">
              <label
                htmlFor="address_type"
                className="block font-medium mb-2"
              >
                Applicant Address Type*
              </label>
              <div className="relative w-full">
                <div
                  className="w-full p-4 bg-white h-[67px] cursor-pointer flex justify-between items-center border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                  onClick={() => setIsAddressTypeOpen(!isAddressTypeOpen)}
                >
                  <span className="text-gray-700">
                    {formDataApplicant?.address_type ||
                      "Select Address Type"}
                  </span>
                  <svg
                    className={`w-5 h-5 text-gray-500 transform transition-transform ${
                      isAddressTypeOpen ? "rotate-180" : ""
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

                {isAddressTypeOpen && (
                  <ul className="absolute z-10 w-full bg-white border border-gray-300 rounded-md mt-1 shadow-lg max-h-60 overflow-y-auto">
                    {[
                      "RESIDENTIAL",
                      "BUSINESS",
                      "RESIDENTIAL OR BUSINESS",
                      "REGISTERED OFFICE",
                    ].map((type, index) => (
                      <li
                        key={index}
                        onClick={() => {
                          const formattedType = type
                            .replace(/\s+/g, "_")
                            .toUpperCase(); // Transform spaces to underscores and make uppercase
                          handleInputChange({
                            target: {
                              name: "address_type",
                              value: formattedType,
                            },
                          });
                          setIsAddressTypeOpen(false);
                        }}
                        className="p-4 text-gray-700 hover:bg-gray-100 cursor-pointer"
                      >
                        {type}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="col-span-1">
              <label
                htmlFor="address_type_category"
                className="block font-medium mb-2"
              >
                Applicant Address Type Category*
              </label>
              <div className="relative w-full">
                <div
                  className="w-full p-4 bg-white h-[67px] cursor-pointer flex justify-between items-center border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                  onClick={() =>
                    setIsAddressTypeCategoryOpen(!isAddressTypeCategoryOpen)
                  }
                >
                  <span className="text-gray-700">
                    {formDataApplicant?.address_type_category ||
                      "Select Address Type Category"}
                  </span>
                  <svg
                    className={`w-5 h-5 text-gray-500 transform transition-transform ${
                      isAddressTypeCategoryOpen ? "rotate-180" : ""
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

                {isAddressTypeCategoryOpen && (
                  <ul className="absolute z-10 w-full bg-white border border-gray-300 rounded-md mt-1 shadow-lg max-h-60 overflow-y-auto">
                    {["PERMANENT", "CORRESPONDANCE"].map((category, index) => (
                      <li
                        key={index}
                        onClick={() => {
                          handleInputChange({
                            target: {
                              name: "address_type_category",
                              value: category,
                            },
                          });
                          setIsAddressTypeCategoryOpen(false);
                        }}
                        className="p-4 text-gray-700 hover:bg-gray-100 cursor-pointer"
                      >
                        {category}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="col-span-1">
              <label
                htmlFor="flat_door_no"
                className="block font-medium mb-2"
              >
                Applicant Flat No*
              </label>
              <input
                id="flat_door_no"
                type="text"
                name="flat_door_no"
                placeholder="Enter Flat Number"
                value={formDataApplicant?.flat_door_no || ""}
                onChange={handleInputChange}
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#BA8F40]"
              />
            </div>

            <div className="col-span-1">
              <label
                htmlFor="building_name"
                className="block font-medium mb-2"
              >
                Applicant Building Name*
              </label>
              <input
                id="building_name"
                type="text"
                name="building_name"
                placeholder="Enter Building Name"
                value={formDataApplicant?.building_name || ""}
                onChange={handleInputChange}
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#BA8F40]"
              />
            </div>

            <div className="col-span-1">
              <label
                htmlFor="road"
                className="block font-medium mb-2"
              >
                Applicant Road Name*
              </label>
              <input
                id="road"
                type="text"
                name="road"
                placeholder="Enter Road Name"
                value={formDataApplicant?.road || ""}
                onChange={handleInputChange}
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#BA8F40]"
              />
            </div>

            <div className="col-span-1">
              <label
                htmlFor="city"
                className="block font-medium mb-2"
              >
                Applicant City*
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
              <label
                htmlFor="district"
                className="block font-medium mb-2"
              >
                Applicant District*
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
              <label
                htmlFor="state"
                className="block font-medium mb-2"
              >
                Applicant State*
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
              <label
                htmlFor="country"
                className="block font-medium mb-2"
              >
                Applicant Country*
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
              <label
                htmlFor="pin_code"
                className="block font-medium mb-2"
              >
                Applicant Pin Code*
              </label>
              <input
                id="pin_code"
                type="number"
                name="pin_code"
                placeholder="Enter Pin Code"
                className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                value={formDataApplicant?.pin_code || ""}
                onChange={handleInputChange}
              />
            </div>
          </form>
        </div>

        {/* Co-Applicant Section */}
        {applicantType === "meAndCoApplicant" && (
          <div className="bg-gray-100 w-full max-w-[1100px] p-6 mt-10 mb-8">
            <h2 className="text-4xl font-semibold text-gray-800 mb-4">
              Co-Applicant Address Details
            </h2>
            <div className="border mb-10"></div>
            <form className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="col-span-1">
                <label
                  htmlFor="address_type"
                  className="block font-medium mb-2"
                >
                  Co-Applicant Address Type*
                </label>
                <div className="relative w-full">
                  <div
                    className="w-full p-4 bg-white h-[67px] cursor-pointer flex justify-between items-center border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                    onClick={() =>
                      setIsCoApplicantAddressTypeOpen(
                        !isCoApplicantAddressTypeOpen
                      )
                    }
                  >
                    <span className="text-gray-700">
                      {formDataCoApplicant?.address_type ||
                        "Select Address Type"}
                    </span>
                    <svg
                      className={`w-5 h-5 text-gray-500 transform transition-transform ${
                        isCoApplicantAddressTypeOpen ? "rotate-180" : ""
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

                  {isCoApplicantAddressTypeOpen && (
                    <ul className="absolute z-10 w-full bg-white border border-gray-300 rounded-md mt-1 shadow-lg max-h-60 overflow-y-auto">
                      {["RESIDENTIAL", "BUSINESS"].map((type, index) => (
                        <li
                          key={index}
                          onClick={() => {
                            handleCoApplicantInputChange({
                              target: {
                                name: "address_type",
                                value: type,
                              },
                            });
                            setIsCoApplicantAddressTypeOpen(false);
                          }}
                          className="p-4 text-gray-700 hover:bg-gray-100 cursor-pointer"
                        >
                          {type}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="address_type_category"
                  className="block font-medium mb-2"
                >
                  Co-Applicant Address Type Category*
                </label>
                <div className="relative w-full">
                  <div
                    className="w-full p-4 bg-white h-[67px] cursor-pointer flex justify-between items-center border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                    onClick={() =>
                      setIsCoApplicantAddressTypeCategoryOpen(
                        !isCoApplicantAddressTypeCategoryOpen
                      )
                    }
                  >
                    <span className="text-gray-700">
                      {formDataCoApplicant?.address_type_category ||
                        "Select Address Type Category"}
                    </span>
                    <svg
                      className={`w-5 h-5 text-gray-500 transform transition-transform ${
                        isCoApplicantAddressTypeCategoryOpen ? "rotate-180" : ""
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

                  {isCoApplicantAddressTypeCategoryOpen && (
                    <ul className="absolute z-10 w-full bg-white border border-gray-300 rounded-md mt-1 shadow-lg max-h-60 overflow-y-auto">
                      {["PERMANENT", "CORRESPONDANCE"].map(
                        (category, index) => (
                          <li
                            key={index}
                            onClick={() => {
                              handleCoApplicantInputChange({
                                target: {
                                  name: "address_type_category",
                                  value: category,
                                },
                              });
                              setIsCoApplicantAddressTypeCategoryOpen(false);
                            }}
                            className="p-4 text-gray-700 hover:bg-gray-100 cursor-pointer"
                          >
                            {category}
                          </li>
                        )
                      )}
                    </ul>
                  )}
                </div>
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="flat_door_no"
                  className="block font-medium mb-2"
                >
                  Co-Applicant Flat No*
                </label>
                <input
                  id="flat_door_no"
                  type="text"
                  name="flat_door_no"
                  placeholder="Enter Flat Number"
                  value={formDataCoApplicant?.flat_door_no || ""}
                  onChange={handleCoApplicantInputChange}
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#BA8F40]"
                />
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="building_name"
                  className="block font-medium mb-2"
                >
                  Co-Applicant Building Name*
                </label>
                <input
                  id="building_name"
                  type="text"
                  name="building_name"
                  placeholder="Enter Building Name"
                  value={formDataCoApplicant?.building_name || ""}
                  onChange={handleCoApplicantInputChange}
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#BA8F40]"
                />
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="road"
                  className="block font-medium mb-2"
                >
                  Co-Applicant Road Name*
                </label>
                <input
                  id="road"
                  type="text"
                  name="road"
                  placeholder="Enter Road Name"
                  value={formDataCoApplicant?.road || ""}
                  onChange={handleCoApplicantInputChange}
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#BA8F40]"
                />
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="city"
                  className="block font-medium mb-2"
                >
                  Co-Applicant City*
                </label>
                <input
                  id="city"
                  type="text"
                  name="city"
                  placeholder="Enter City"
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
                  Co-Applicant District*
                </label>
                <input
                  id="district"
                  type="text"
                  name="district"
                  placeholder="Enter District"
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
                  Co-Applicant State*
                </label>
                <input
                  id="state"
                  type="text"
                  name="state"
                  placeholder="Enter State"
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
                  Co-Applicant Country*
                </label>
                <input
                  id="country"
                  type="text"
                  name="country"
                  placeholder="Enter Country"
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                  value={formDataCoApplicant?.country || ""}
                  onChange={handleCoApplicantInputChange}
                />
              </div>

              <div className="col-span-1">
                <label
                  htmlFor="pin_code"
                  className="block font-medium mb-2"
                >
                  Co-Applicant Pin Code*
                </label>
                <input
                  id="pin_code"
                  type="number"
                  name="pin_code"
                  placeholder="Enter Pin Code"
                  className="w-full bg-white text-gray-700 h-[67px] px-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#BA8F40]"
                  value={formDataCoApplicant?.pin_code || ""}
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

export default AddressSection;
