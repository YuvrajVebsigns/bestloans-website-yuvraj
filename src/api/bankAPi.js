import { authenticateApplicant } from "./api";
import { toast } from "react-toastify";


export const applicantBankDetails = async (formData, setLoading) => {
    setLoading(true);
    const publicId = localStorage.getItem("public_id");
    const jwtToken = localStorage.getItem("jwt_token");
  
    if (!publicId || !jwtToken) {
      toast.error("User authentication missing. Please log in again.");
      setLoading(false);
      return;
    }
  
    // Prepare the request data for bank details
    const requestData = {
      bank_account_type: formData.bank_account_type || "",
      bank_account_no: formData.bank_account_no || "",
      bank_ifsc: formData.bank_ifsc || "",
      bank_micr: formData.bank_micr || "",
      name: formData.name || "", // Account Holder Name
      bank_address: formData.bank_address || "",
      bank_name: formData.bank_name || "",
    };
  
    try {
      const response = await authenticateApplicant(
        requestData,
        `/applicant/onboarding/${publicId}/bank`,
        "post",
        {
          headers: {
            "Content-Type": "application/json",
            "x-auth-token": jwtToken,
          },
        }
      );
  
      console.log("API Response:", response);
  
      if (response.data.success) {
        toast.success("Bank details submitted successfully!");
        return true;
      } else {
        toast.error(response.data.message || "Submission failed.");
        return false;
      }
    } catch (error) {
      console.error("API Error:", error);
      toast.error("Error submitting bank details. Please try again.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  export const getApplicantBankDetails = async (setLoading) => {
    setLoading(true);
  
    const publicId = localStorage.getItem("public_id")?.trim();
    const jwtToken = localStorage.getItem("jwt_token")?.trim();
  
    console.log("Stored JWT Token:", jwtToken);
    console.log("Stored Public ID:", publicId);
  
    if (!publicId || !jwtToken) {
      // toast.error("User authentication missing. Please log in again.");
      console.error("Authentication missing. Public ID or JWT Token not found.");
      setLoading(false);
      return null;
    }
  
    try {
      // Call the API with the correct GET request format for fetching bank details
      const response = await authenticateApplicant(
        {}, // Pass an empty object to avoid undefined issues
        `/applicant/onboarding/${publicId}/bank`,
        "get"
      );
  
      // Log the complete API response
      console.log("API Response:", response);
  
      // Check for a successful response and ensure data is available
      if (response?.status === 200 && response?.data?.success) {
        // Check if the payload is non-empty
        const bankDetails = response.data.payload;
  
        if (!bankDetails || bankDetails.length === 0) {
          // toast.error("No bank details found.");
          console.error("No bank details in the response.");
          return null; // Return null if no details are found
        }
  
        // toast.success("Applicant bank details fetched successfully!");
        console.log("Fetched Applicant Bank Details:", bankDetails);
        return bankDetails;
      } else {
        const errorMessage =
          response?.data?.message || "Failed to fetch bank details.";
        // toast.error(errorMessage);
        console.error("API Response Error:", errorMessage);
        return null;
      }
    } catch (error) {
      console.error("API Request Failed:", error);
  
      if (error?.response) {
        console.error("Error Response Data:", error.response.data);
      }
  
      // toast.error("Error fetching applicant bank details. Please try again.");
      return null;
    } finally {
      setLoading(false);
    }
  };
  
  
  
  export const coApplicantBankDetails = async (formData, setLoading) => {
    setLoading(true);

    const publicId = localStorage.getItem("public_id"); // Get public_id from localStorage
    const coApplicantId = localStorage.getItem("co_applicant_id"); // Get co_applicant_id from localStorage
    const jwtToken = localStorage.getItem("jwt_token");

    if (!publicId || !coApplicantId || !jwtToken) {
        toast.error("Authentication missing. Please log in again.");
        setLoading(false);
        return;
    }

    // Prepare request data for co-applicant's bank details
    const requestData = {
        co_applicant_id: coApplicantId, // Bind co_applicant_id
        bank_account_type: formData.bank_account_type || "",
        bank_account_no: formData.bank_account_no || "",
        bank_ifsc: formData.bank_ifsc || "",
        bank_micr: formData.bank_micr || "",
        name: formData.name || "",
        bank_address: formData.bank_address || "",
        bank_name: formData.bank_name || ""
    };

    try {
        const response = await authenticateApplicant(
            requestData,
            `/applicant/onboarding/${publicId}/co_applicant/bank`, // Bind public_id in URL
            "post",
            {
                headers: {
                    "Content-Type": "application/json",
                    "x-auth-token": jwtToken,
                },
            }
        );

        console.log("API Response:", response);

        if (response.data.success) {
            toast.success("Co-applicant bank details submitted successfully!");
            return true;
        } else {
            toast.error(response.data.message || "Submission failed.");
            return false;
        }
    } catch (error) {
        console.error("API Error:", error);
        toast.error("Error submitting co-applicant bank details. Please try again.");
        return false;
    } finally {
        setLoading(false);
    }
};

export const getCoApplicantBankDetails = async (setLoading) => {
  setLoading(true);

  const publicId = localStorage.getItem("public_id")?.trim();
  const jwtToken = localStorage.getItem("jwt_token")?.trim();

  console.log("Stored JWT Token:", jwtToken);
  console.log("Stored Public ID:", publicId);

  if (!publicId || !jwtToken) {
    // toast.error("User authentication missing. Please log in again.");
    console.error("Authentication missing. Public ID or JWT Token not found.");
    setLoading(false);
    return null;
  }

  try {
    // Call the API with the correct GET request format for fetching co-applicant bank details
    const response = await authenticateApplicant(
      {}, // Pass an empty object to avoid undefined issues
      `/applicant/onboarding/${publicId}/co_applicant/bank`,
      "get"
    );

    // Log the complete API response
    console.log("API Response:", response);

    // Check for a successful response and ensure data is available
    if (response?.status === 200 && response?.data?.success) {
      // Check if the payload is non-empty
      const bankDetails = response.data.payload;

      if (!bankDetails || Object.keys(bankDetails).length === 0) {
        // toast.error("No bank details found.");
        console.error("No bank details in the response.");
        return null; // Return null if no details are found
      }

      // toast.success("Co-Applicant bank details fetched successfully!");
      console.log("Fetched Co-Applicant Bank Details:", bankDetails);
      return bankDetails;
    } else {
      const errorMessage =
        response?.data?.message || "Failed to fetch co-applicant bank details.";
      // toast.error(errorMessage);
      console.error("API Response Error:", errorMessage);
      return null;
    }
  } catch (error) {
    console.error("API Request Failed:", error);

    if (error?.response) {
      console.error("Error Response Data:", error.response.data);
    }

    // toast.error("Error fetching co-applicant bank details. Please try again.");
    return null;
  } finally {
    setLoading(false);
  }
};


  

