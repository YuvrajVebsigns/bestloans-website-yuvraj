import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ApplyLoan from "./ApplyLoan";
import {
  applicantIdentityDetails,
  coApplicantIdentityDetails,
  getApplicantIdentityDetails,
  getCoApplicantIdentityDetails,
  submitLoanApplication,
} from "../../api/identityApi";
import {
  applicantAddress,
  coApplicantAddress,
  getApplicantAddress,
  getCoApplicantAddress,
} from "../../api/addressApi";
import {
  applicantDocumentsUpload,
  coApplicantDocumentsUpload,
  getApplicantDocuments,
  getCoApplicantDocuments,
} from "../../api/documentsUploadAPi";
import {
  propertyDetails,
  getAppAndCoAppPropertyDetails,
} from "../../api/propertyAPi";
import {
  applicantBankDetails,
  coApplicantBankDetails,
  getApplicantBankDetails,
  getCoApplicantBankDetails,
} from "../../api/bankAPi";
import {
  applicantEmploymentDetails,
  coApplicantEmploymentDetails,
  getApplicantEmploymentDetails,
  getCoApplicantEmploymentDetails,
} from "../../api/employmentApi";
import { ChevronsLeft, ChevronsRight } from "lucide-react";
import Footer from "../../Components/Footer";
import Header from "../../Components/Header";
import AddressSection from "./AddressSection";
import EmploymentSection from "./EmploymentSection";
import BankSection from "./BankSection";
import PropertySection from "./PropertySection";
import DocumentsSection from "./DocumentsSection";
import PreviewForm from "./PreviewForm";
import SEO from "../../Components/SEO";

const steps = [
  "Personal Details",
  "Address Details",
  "Employment Details",
  "Bank Details",
  "Property Details",
  "Documents",
  "Preview",
];

export default function LoanApplicationStepper() {
  const [currentStep, setCurrentStep] = useState(
    Number(localStorage.getItem("currentStep")) || 0
  );
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({});
  // const [applicantType, setApplicantType] = useState("meAndCoApplicant"); // ✅ Added this
  const [applicantType, setApplicantType] = useState("justMe"); // ✅ Added this
  const [applicantDetails, setApplicantDetails] = useState([]);
  const [coApplicantDetails, setCoApplicantDetails] = useState([]);
  const [addressDetails, setAddressDetails] = useState([]);
  const [coApplicantAddressDetails, setcoApplicantAddressDetails] = useState(
    []
  );
  const [employmentDetails, setEmploymentDetails] = useState([]);
  const [coApplicantemploymentDetails, setcoApplicantemploymentDetails] =
    useState([]);
  // Change from empty array to null
  const [bankDetails, setBankDetails] = useState(null);
  const [coAppbankDetails, setCoAppBankDetails] = useState(null);
  const [appCoAppropertyDetails, setAppCoAppropertyDetails] = useState([]);
  const [applicantDocumentDetails, setApplicantDocumentDetails] = useState([]);
  const [coApplicantDocumentDetails, setCoApplicantDocumentDetails] = useState(
    []
  );
  const totalSteps = 7; // Define the total number of steps
  const navigate = useNavigate();

  const isLastStep = currentStep === totalSteps - 1;

  // Update localStorage whenever currentStep changes
  useEffect(() => {
    localStorage.setItem("currentStep", currentStep);
  }, [currentStep]);

  const fetchDetails = async () => {
    // Start loading
    setLoading(true);

    try {
      // Fetch applicant details
      const applicantDetails = await getApplicantIdentityDetails(setLoading);
      const coApplicantDetails = await getCoApplicantIdentityDetails(
        setLoading
      );
      const addressDetails = await getApplicantAddress(setLoading); // Add getApplicantAddress here
      const coApplicantAddressDetails = await getCoApplicantAddress(setLoading); // Add getApplicantAddress here
      const employmentDetails = await getApplicantEmploymentDetails(setLoading); // Add getApplicantAddress here
      const coApplicantemploymentDetails =
        await getCoApplicantEmploymentDetails(setLoading); // Add getApplicantAddress here
      const bankDetails = await getApplicantBankDetails(setLoading); // Add getApplicantAddress here
      const coAppbankDetails = await getCoApplicantBankDetails(setLoading); // Add getApplicantAddress here
      const appCoAppropertyDetails = await getAppAndCoAppPropertyDetails(
        setLoading
      ); // Add getApplicantAddress here
      const applicantDocumentDetails = await getApplicantDocuments(setLoading);
      const coApplicantDocumentDetails = await getCoApplicantDocuments(
        setLoading
      );

      console.log("🚀 Applicant Details:", applicantDetails);
      console.log("🚀 Co-Applicant Details:", coApplicantDetails);
      console.log("🚀 Address Details:", addressDetails);
      console.log(
        "🚀 Co-Applicant Address Details:",
        coApplicantAddressDetails
      );
      console.log("🚀 Employment Details:", employmentDetails);
      console.log(
        "🚀 Co-Applicant Employment Details:",
        coApplicantemploymentDetails
      );
      console.log("🚀 Applicant Bank Details:", bankDetails);
      console.log("🚀 Co-Applicant Bank Details:", coAppbankDetails);

      // Update state if details are available
      if (applicantDetails?.length > 0) {
        setApplicantDetails(applicantDetails[0]);
      } else {
        console.error("❌ No applicant details received.");
      }

      if (coApplicantDetails?.length > 0) {
        setCoApplicantDetails(coApplicantDetails); // Use the fetched data
      } else {
        console.error("❌ No co-applicant details received.");
        setCoApplicantDetails([]); // Ensure it's an array even if empty
      }

      if (addressDetails?.length > 0) {
        setAddressDetails(addressDetails[0]); // Assuming you're storing address details in a state
      } else {
        console.error("❌ No address details received.");
        setAddressDetails([]); // Ensure it's an array even if empty
      }
      if (coApplicantAddressDetails?.length > 0) {
        setcoApplicantAddressDetails(coApplicantAddressDetails[0]); // Assuming you're storing address details in a state
      } else {
        console.error("❌ No address details received.");
        setcoApplicantAddressDetails([]); // Ensure it's an array even if empty
      }
      if (coApplicantAddressDetails?.length > 0) {
        setcoApplicantAddressDetails(coApplicantAddressDetails[0]); // Assuming you're storing address details in a state
      } else {
        console.error("❌ No address details received.");
        setcoApplicantAddressDetails([]); // Ensure it's an array even if empty
      }
      if (employmentDetails?.length > 0) {
        setEmploymentDetails(employmentDetails[0]); // Assuming you're storing address details in a state
      } else {
        console.error("❌ No address details received.");
        setEmploymentDetails([]); // Ensure it's an array even if empty
      }
      if (coApplicantemploymentDetails?.length > 0) {
        setcoApplicantemploymentDetails(coApplicantemploymentDetails[0]); // Assuming you're storing address details in a state
      } else {
        console.error("❌ No address details received.");
        setcoApplicantemploymentDetails([]); // Ensure it's an array even if empty
      }
      if (bankDetails) {
        // Check if object exists
        setBankDetails(bankDetails);
      } else {
        console.error("❌ No address details received.");
        setBankDetails([]); // Ensure it's an array even if empty
      }
      if (coAppbankDetails) {
        // Check if object exists
        setCoAppBankDetails(coAppbankDetails);
      } else {
        console.error("❌ No address details received.");
        setCoAppBankDetails([]); // Ensure it's an array even if empty
      }
      if (appCoAppropertyDetails?.length > 0) {
        setAppCoAppropertyDetails(appCoAppropertyDetails[0]); // Assuming you're storing address details in a state
      } else {
        console.error("❌ No address details received.");
        setAppCoAppropertyDetails([]); // Ensure it's an array even if empty
      }
      if (applicantDocumentDetails?.length > 0) {
        setApplicantDocumentDetails(applicantDocumentDetails || []); // Store the entire array
      } else {
        console.error("❌ No address details received.");
        setApplicantDocumentDetails([]); // Ensure it's an array even if empty
      }
      if (coApplicantDocumentDetails?.length > 0) {
        setCoApplicantDocumentDetails(coApplicantDocumentDetails || []); // Store the entire array
      } else {
        console.error("❌ No address details received.");
        setCoApplicantDocumentDetails([]); // Ensure it's an array even if empty
      }
    } catch (error) {
      console.error("❌ Error fetching details:", error);
    } finally {
      setLoading(false); // Stop loading after the process is complete
    }
  };

  useEffect(() => {
    fetchDetails();
  }, []);

  const handleFormChange = (updatedData) => {
    setFormData((prevData) => {
      const newFormData = { ...prevData, ...updatedData, applicantType }; // Ensures applicantType is included
      console.log("Updated Form Data:", JSON.stringify(newFormData, null, 2));
      return newFormData;
    });
  };

  const stepFunctions = [
    // Step 1: Personal Details API Functions
    async () => {
      console.log(
        "Submitting Personal Details:",
        formData,
        "Applicant Type:",
        applicantType
      );

      if (applicantType === "justMe") {
        return await applicantIdentityDetails(formData, setLoading);
      } else {
        console.log("Calling both applicant and co-applicant identity APIs...");

        // Call both APIs simultaneously and wait for both to complete
        const [applicantResponse, coApplicantResponse] = await Promise.all([
          applicantIdentityDetails(formData, setLoading),
          coApplicantIdentityDetails(formData, setLoading),
        ]);

        // Proceed to the next step only if both succeed
        return applicantResponse && coApplicantResponse;
      }
    },

    // Step 2: Address Details API Functions
    async () => {
      console.log(
        "Submitting Address Details:",
        formData,
        "Applicant Type:",
        applicantType
      );

      if (applicantType === "justMe") {
        // Only call the applicantAddress API for justMe
        return await applicantAddress(formData, setLoading);
      } else {
        // If applicant type is not justMe, call both APIs in parallel
        try {
          console.log("Calling applicantAddress...");
          const applicantResponsePromise = applicantAddress(
            formData,
            setLoading
          );

          console.log("Calling coApplicantAddress...");
          const coApplicantResponsePromise = coApplicantAddress(
            formData,
            setLoading
          );

          // Wait for both promises to resolve using Promise.all
          const [applicantResponse, coApplicantResponse] = await Promise.all([
            applicantResponsePromise,
            coApplicantResponsePromise,
          ]);

          // Return true if both responses are successful
          return applicantResponse && coApplicantResponse;
        } catch (error) {
          console.error("Error during address API calls:", error);
          return false;
        }
      }
    },

    // Step 3: Employment Details API Function
    async () => {
      console.log(
        "Submitting Employment Details:",
        formData,
        "Applicant Type:",
        applicantType
      );

      if (applicantType === "justMe") {
        console.log("Calling applicantEmploymentDetails...");
        return await applicantEmploymentDetails(formData, setLoading);
      } else {
        // If the applicant type is not "justMe", call both APIs in parallel
        try {
          console.log("Calling applicantEmploymentDetails...");
          const applicantResponsePromise = applicantEmploymentDetails(
            formData,
            setLoading
          );

          console.log("Calling coApplicantEmploymentDetails...");
          const coApplicantResponsePromise = coApplicantEmploymentDetails(
            formData,
            setLoading
          );

          // Wait for both promises to resolve using Promise.all
          const [applicantResponse, coApplicantResponse] = await Promise.all([
            applicantResponsePromise,
            coApplicantResponsePromise,
          ]);

          // Return true if both responses are successful
          return applicantResponse && coApplicantResponse;
        } catch (error) {
          console.error("Error during employment API calls:", error);
          return false;
        }
      }
    },

    // Step 4: Bank Details API Function
    async () => {
      console.log(
        "Submitting Bank Details:",
        formData,
        "Applicant Type:",
        applicantType
      );

      if (applicantType === "justMe") {
        console.log("Calling applicantBankDetails...");
        return await applicantBankDetails(formData, setLoading);
      } else {
        // If the applicant type is not "justMe", call both APIs in parallel
        try {
          console.log("Calling applicantBankDetails...");
          const applicantResponsePromise = applicantBankDetails(
            formData,
            setLoading
          );

          console.log("Calling coApplicantBankDetails...");
          const coApplicantResponsePromise = coApplicantBankDetails(
            formData,
            setLoading
          );

          // Wait for both promises to resolve using Promise.all
          const [applicantResponse, coApplicantResponse] = await Promise.all([
            applicantResponsePromise,
            coApplicantResponsePromise,
          ]);

          // Return true if both responses are successful
          return applicantResponse && coApplicantResponse;
        } catch (error) {
          console.error("Error during bank API calls:", error);
          return false;
        }
      }
    },
    // Step 5: Property Details API Function
    async () => {
      console.log("Submitting Property Details:", formData);

      try {
        console.log("Calling propertyDetails...");
        const response = await propertyDetails(formData, setLoading);

        return response; // Return success/failure status
      } catch (error) {
        console.error("Error during property API call:", error);
        return false;
      }
    },

    // Step 6: Documents Upload API Function
    async () => {
      console.log("Submitting Documents Section:", formData);

      try {
        if (applicantType === "justMe") {
          console.log("Calling applicantDocumentsUpload...");
          const response = await applicantDocumentsUpload(formData, setLoading);
          return response;
        } else {
          console.log(
            "Calling both applicantDocumentsUpload and coApplicantDocumentsUpload..."
          );

          const [applicantResponse, coApplicantResponse] = await Promise.all([
            applicantDocumentsUpload(formData, setLoading),
            coApplicantDocumentsUpload(formData, setLoading),
          ]);

          return applicantResponse && coApplicantResponse;
        }
      } catch (error) {
        console.error("API Error:", error);
        return false;
      }
    },
    // Step 7 Preview form
    async () => {
      console.log("Submitting Documents Section:", formData);

      try {
        let identityDetails = null;
        let coApplicantDetails = null;
        let addressDetails = null;
        let coApplicantAddressDetails = null;
        let employmentDetails = null;
        let coApplicantEmploymentDetails = null;
        let bankDetails = null; // Define bankDetails variable
        let coAppbankDetails = null; // Define bankDetails variable
        let appCoAppropertyDetails = null; // Define bankDetails variable
        let applicantDocumentDetails = null; // Define bankDetails variable
        let coApplicantDocumentDetails = null; // Define bankDetails variable

        // Fetch applicant identity details only if applicantType is 'justMe'
        if (applicantType === "justMe") {
          console.log("Fetching Applicant Identity Details...");
          identityDetails = await getApplicantIdentityDetails(setLoading);

          if (!identityDetails || identityDetails.length === 0) {
            console.error(
              "Failed to fetch applicant identity details or no data available."
            );
            return false;
          }
          console.log("Fetched Applicant Identity Details:", identityDetails);

          console.log("Fetching Co-Applicant Identity Details...");
          coApplicantDetails = await getCoApplicantIdentityDetails(setLoading);

          if (
            !coApplicantDetails ||
            Object.keys(coApplicantDetails).length === 0
          ) {
            console.error("No co-applicant details found.");
          } else {
            console.log(
              "Fetched Co-Applicant Identity Details:",
              coApplicantDetails
            );
          }

          console.log("Fetching Address Details...");
          addressDetails = await getApplicantAddress(setLoading);

          if (!addressDetails || addressDetails.length === 0) {
            console.error(
              "Failed to fetch address details or no data available."
            );
            return false;
          }
          console.log("Fetched Address Details:", addressDetails);

          console.log("Fetching Co-Applicant Address Details...");
          coApplicantAddressDetails = await getCoApplicantAddress(setLoading);

          if (
            !coApplicantAddressDetails ||
            coApplicantAddressDetails.length === 0
          ) {
            console.error(
              "Failed to fetch co-applicant address details or no data available."
            );
            return false;
          }
          console.log(
            "Fetched Co-Applicant Address Details:",
            coApplicantAddressDetails
          );

          console.log("Fetching Employment Details...");
          employmentDetails = await getApplicantEmploymentDetails(setLoading);

          if (!employmentDetails || employmentDetails.length === 0) {
            console.error(
              "Failed to fetch employment details or no data available."
            );
            return false;
          }
          console.log("Fetched Employment Details:", employmentDetails);

          console.log("Fetching Co-Applicant Employment Details...");
          coApplicantEmploymentDetails = await getCoApplicantEmploymentDetails(
            setLoading
          );

          if (
            !coApplicantEmploymentDetails ||
            coApplicantEmploymentDetails.length === 0
          ) {
            console.error(
              "Failed to fetch co-applicant employment details or no data available."
            );
            return false;
          }
          console.log(
            "Fetched Co-Applicant Employment Details:",
            coApplicantEmploymentDetails
          );

          // ✅ Correctly Calling and Logging `getApplicantBankDetails`
          console.log("Fetching Bank Details...");
          bankDetails = await getApplicantBankDetails(setLoading);

          if (!bankDetails || bankDetails.length === 0) {
            console.error("Failed to fetch bank details or no data available.");
            return false;
          }
          console.log("Fetched Bank Details:", bankDetails);

          // ✅ Correctly Calling and Logging `getApplicantBankDetails`
          console.log("Fetching Bank Details...");
          coAppbankDetails = await getCoApplicantBankDetails(setLoading);

          if (!coAppbankDetails || coAppbankDetails.length === 0) {
            console.error("Failed to fetch bank details or no data available.");
            return false;
          }
          console.log("Fetched Bank Details:", coAppbankDetails);

          // ✅ Correctly Calling and Logging `getAppAndCoAppPropertyDetails`
          console.log("Fetching Property Details...");
          appCoAppropertyDetails = await getAppAndCoAppPropertyDetails(
            setLoading
          );

          if (!appCoAppropertyDetails || appCoAppropertyDetails.length === 0) {
            console.error(
              "Failed to fetch property details or no data available."
            );
            return false;
          }
          console.log("Fetched Property Details:", appCoAppropertyDetails);

          // ✅ Correctly Calling and Logging `getApplicantDocuments`
          console.log("Fetching Documents Details...");
          applicantDocumentDetails = await getApplicantDocuments(setLoading);

          if (
            !applicantDocumentDetails ||
            applicantDocumentDetails.length === 0
          ) {
            console.error(
              "Failed to fetch documents details or no data available."
            );
            return false;
          }
          console.log("Fetched Documents Details:", applicantDocumentDetails);

          console.log("Fetching Documents Details...");
          coApplicantDocumentDetails = await getCoApplicantDocuments(
            setLoading
          );

          if (
            !coApplicantDocumentDetails ||
            coApplicantDocumentDetails.length === 0
          ) {
            console.error(
              "Failed to fetch documents details or no data available."
            );
            return false;
          }
          console.log("Fetched Documents Details:", coApplicantDocumentDetails);
        }

        // Return success if all details are fetched
        return (
          identityDetails &&
          identityDetails.length > 0 &&
          coApplicantDetails &&
          Object.keys(coApplicantDetails).length > 0 &&
          addressDetails &&
          addressDetails.length > 0 &&
          coApplicantAddressDetails &&
          coApplicantAddressDetails.length > 0 &&
          employmentDetails &&
          employmentDetails.length > 0 &&
          coApplicantEmploymentDetails &&
          coApplicantEmploymentDetails.length > 0 &&
          bankDetails &&
          bankDetails.length > 0 &&
          coAppbankDetails &&
          coAppbankDetails.length > 0 &&
          appCoAppropertyDetails &&
          appCoAppropertyDetails.length > 0 &&
          applicantDocumentDetails &&
          applicantDocumentDetails.length > 0 &&
          coApplicantDocumentDetails &&
          coApplicantDocumentDetails.length > 0
        );
      } catch (error) {
        console.error("API Error:", error);
        return false;
      }
    },
  ];

  // const nextStep = async () => {
  //   if (currentStep < steps.length - 1) {
  //     const success = await stepFunctions[currentStep]?.();
  //     if (success) {
  //       const next = currentStep + 1;
  //       setCurrentStep(next);
  //       localStorage.setItem("currentStep", next); // Store the new step

  //       setFormData((prevData) => ({
  //         applicantType: prevData.applicantType,
  //         public_id: prevData.public_id,
  //       }));
  //     }
  //   }
  // };
  const nextStep = async () => {
    if (currentStep < steps.length - 1) {
      const success = await stepFunctions[currentStep]?.();
      if (success) {
        const next = currentStep + 1;
        setCurrentStep(next);
        localStorage.setItem("currentStep", next); // Store the new step

        setFormData((prevData) => ({
          applicantType: prevData.applicantType,
          public_id: prevData.public_id,
        }));

        // Define query parameters for each step
        const stepQueryParams = [
          "personal-details-success",
          "address-details-success",
          "employment-details-success",
          "bank-details-success",
          "property-details-success",
          "documents-success",
        ];

        // Update URL only if it's a valid step
        if (currentStep < stepQueryParams.length) {
          navigate(`?${stepQueryParams[currentStep]}=true`, { replace: true });
        }
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      const prev = currentStep - 1;
      setCurrentStep(prev);
      localStorage.setItem("currentStep", prev); // Store the new step
    }
  };

  const handleSubmit = async () => {
    const result = await submitLoanApplication(setLoading);
    if (result) {
      console.log("Loan application successfully submitted.");
      localStorage.removeItem("currentStep"); // Clear step progress

      // First, update the URL with the success query parameter
      navigate("/apply-loan?submit-application-success=true", {
        replace: true,
      });

      // Then, redirect to the homepage after a short delay (e.g., 2 seconds)
      setTimeout(() => {
        navigate("/", { replace: true });
      }, 2000);
    }
  };

  return (
    <div className="font-helvetica">
      {/* ✅ Add SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />
      <Header style={{ backgroundColor: "#ffffff", color: "black" }} />

      <div className="max-w-7xl mx-auto p-6 mt-32">
        {/* Stepper Navigation */}
        <div className="grid grid-cols-2 sm:grid-cols-7 gap-4 mb-6">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center">
              <div
                className={`w-8 h-8 flex items-center justify-center rounded-full text-white font-bold ${
                  currentStep === index ? "bg-[#33315B]" : "bg-gray-300"
                }`}
              >
                {index + 1}
              </div>
              <p className="text-sm mt-2 text-center">{step}</p>
            </div>
          ))}
        </div>

        {/* Form Sections */}
        <div className="p-6 bg-white shadow-md rounded-lg">
          {currentStep === 0 && (
            <ApplyLoan
              formData={formData}
              onFormChange={handleFormChange}
              applicantType={applicantType} // ✅ Passing applicantType
              setApplicantType={setApplicantType} // ✅ Pass function to update applicantType
            />
          )}
          {currentStep === 1 && (
            <AddressSection
              formData={formData}
              onFormChange={handleFormChange}
              applicantType={applicantType} // ✅ Pass applicantType to AddressSection
            />
          )}
          {currentStep === 2 && (
            <EmploymentSection
              formData={formData}
              onFormChange={handleFormChange}
              applicantType={applicantType} // ✅ Pass applicantType to EmploymentSection
            />
          )}
          {currentStep === 3 && (
            <BankSection
              formData={formData}
              onFormChange={handleFormChange}
              applicantType={applicantType} // ✅ Pass applicantType to BankSection
            />
          )}
          {currentStep === 4 && (
            <PropertySection
              formData={formData}
              onFormChange={handleFormChange}
              applicantType={applicantType} // ✅ Pass applicantType to PropertySection
            />
          )}
          {currentStep === 5 && (
            <DocumentsSection
              formData={formData}
              onFormChange={handleFormChange}
              applicantType={applicantType} // ✅ Pass applicantType to DocumentsSection
            />
          )}
          <div>
            {loading ? (
              <div className="loading-indicator">Loading...</div> // You can replace this with a spinner or custom loading indicator
            ) : (
              currentStep === 6 && (
                <PreviewForm
                  applicantDetails={applicantDetails}
                  coApplicantDetails={coApplicantDetails}
                  addressDetails={addressDetails}
                  coApplicantAddressDetails={coApplicantAddressDetails}
                  employmentDetails={employmentDetails}
                  coApplicantemploymentDetails={coApplicantemploymentDetails}
                  bankDetails={bankDetails}
                  coAppbankDetails={coAppbankDetails}
                  appCoAppropertyDetails={appCoAppropertyDetails}
                  applicantDocumentDetails={applicantDocumentDetails}
                  coApplicantDocumentDetails={coApplicantDocumentDetails}
                />
              )
            )}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:gap-4 mt-6">
          <button
            onClick={prevStep}
            disabled={currentStep === 0 || loading}
            className="bg-gradient-to-r from-[#C69347] via-[#F4DA99] to-[#BA8F40] text-[#33315B] px-6 py-2 font-semibold hover:bg-gradient-to-r hover:from-[#BA8F40] hover:via-[#F4DA99] hover:to-[#C69347] h-[55px] w-[198px] flex items-center justify-between rounded disabled:opacity-50 mb-4 sm:mb-0 sm:w-auto sm:mr-4 lg:w-[250px]"
          >
            <ChevronsLeft className="w-5 h-5 text-[#33315B]" />
            <span className="font-extralight opacity-50">|</span>
            <span>Previous</span>
          </button>

          <button
            onClick={isLastStep ? handleSubmit : nextStep}
            disabled={loading}
            className="bg-gradient-to-r from-[#BA8F40] via-[#F4DA99] to-[#C69347] gap-[4px] text-[#33315B] px-6 py-2 font-semibold hover:bg-gradient-to-r hover:from-[#C69347] hover:via-[#F4DA99] hover:to-[#BA8F40] h-[55px] w-[198px] flex items-center rounded justify-between sm:w-auto lg:w-[250px]"
          >
            {loading ? "Submitting..." : isLastStep ? "Submit" : "Next"}
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
