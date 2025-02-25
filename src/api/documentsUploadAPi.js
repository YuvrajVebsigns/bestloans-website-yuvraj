import { authenticateApplicant } from "./api";
import { toast } from "react-toastify";

export const applicantDocumentsUpload = async (formData, setLoading) => {
  setLoading(true);
  const publicId = localStorage.getItem("public_id");
  const jwtToken = localStorage.getItem("jwt_token");

  if (!publicId || !jwtToken) {
    toast.error("User authentication missing. Please log in again.");
    setLoading(false);
    return false;
  }

  // Prepare the request data for document upload
  const requestData = {
    payload: formData.documents || [],
  };

  try {
    const response = await authenticateApplicant(
      requestData,
      `/applicant/onboarding/${publicId}/upload_document`, // Using backticks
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
      toast.success("Documents uploaded successfully!");
      return response.data;
    } else {
      toast.error(response.data.message || "Document upload failed.");
      return false;
    }
  } catch (error) {
    console.error("API Error:", error);
    toast.error("Error uploading documents. Please try again.");
    return false;
  } finally {
    setLoading(false);
  }
};

export const getApplicantDocuments = async (setLoading) => {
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
    // Call the API with the correct GET request format for fetching documents
    const response = await authenticateApplicant(
      {}, // Pass an empty object to avoid undefined issues
      `/applicant/onboarding/${publicId}/document`, // Updated endpoint
      "get"
    );

    // Log the complete API response
    console.log("API Response:", response);

    // Check for a successful response and ensure data is available
    if (response?.status === 200 && response?.data?.success) {
      // Check if the payload is non-empty
      const documentDetails = response.data.payload;

      if (!documentDetails || documentDetails.length === 0) {
        // toast.error("No document details found.");
        console.error("No document details in the response.");
        return null; // Return null if no details are found
      }

      // toast.success("Applicant documents fetched successfully!");
      console.log("Fetched Document Details:", documentDetails);
      return documentDetails;
    } else {
      const errorMessage =
        response?.data?.message || "Failed to fetch document details.";
      // toast.error(errorMessage);
      console.error("API Response Error:", errorMessage);
      return null;
    }
  } catch (error) {
    console.error("API Request Failed:", error);

    if (error?.response) {
      console.error("Error Response Data:", error.response.data);
    }

    // toast.error("Error fetching applicant documents. Please try again.");
    return null;
  } finally {
    setLoading(false);
  }
};


export const coApplicantDocumentsUpload = async (formData, setLoading) => {
  setLoading(true);

  const publicId = localStorage.getItem("public_id");
  const jwtToken = localStorage.getItem("jwt_token");
  const coApplicantId = localStorage.getItem("co_applicant_id"); // Fetching co_applicant_id

  if (!publicId || !jwtToken || !coApplicantId) {
    toast.error("User authentication missing. Please log in again.");
    setLoading(false);
    return false;
  }

  // Prepare the request payload with co_applicant_id
  const requestData = {
    payload: formData.documents.map((doc) => ({
      ...doc,
      co_applicant_id: coApplicantId, // Inject co_applicant_id into each document
    })),
  };

  try {
    const response = await authenticateApplicant(
      requestData,
      `/applicant/onboarding/${publicId}/co_applicant/upload_document`, // Correct API URL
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
      toast.success("Co-applicant documents uploaded successfully!");
      return response.data;
    } else {
      toast.error(response.data.message || "Co-applicant document upload failed.");
      return false;
    }
  } catch (error) {
    console.error("API Error:", error);
    toast.error("Error uploading co-applicant documents. Please try again.");
    return false;
  } finally {
    setLoading(false);
  }
};

export const getCoApplicantDocuments = async (setLoading) => {
  setLoading(true);

  const publicId = localStorage.getItem("public_id")?.trim();
  const jwtToken = localStorage.getItem("jwt_token")?.trim();

  console.log("Stored JWT Token:", jwtToken);
  console.log("Stored Public ID:", publicId);

  // Check if publicId and jwtToken are available, if not show error
  if (!publicId || !jwtToken) {
    // toast.error("User authentication missing. Please log in again.");
    console.error("Authentication missing. Public ID or JWT Token not found.");
    setLoading(false);
    return null;
  }

  try {
    // Call the API with the correct GET request format for fetching co-applicant documents
    const response = await authenticateApplicant(
      {}, // Pass an empty object as payload
      `/applicant/onboarding/${publicId}/co_applicant/document`, // Correct endpoint
      "get" // HTTP method
    );

    // Log the complete API response for debugging
    console.log("API Response:", response);

    // Check for a successful response and ensure the data is available
    if (response?.status === 200 && response?.data?.success) {
      const documentDetails = response.data.payload;

      // Check if documentDetails array is not empty
      if (!documentDetails || documentDetails.length === 0) {
        // toast.error("No document details found.");
        console.error("No document details in the response.");
        return null; // Return null if no document details are found
      }

      // If documents are found, display a success message
      // toast.success("Co-applicant documents fetched successfully!");
      console.log("Fetched Co-applicant Document Details:", documentDetails);
      return documentDetails;
    } else {
      const errorMessage =
        response?.data?.message || "Failed to fetch co-applicant document details.";
      // toast.error(errorMessage);
      console.error("API Response Error:", errorMessage);
      return null;
    }
  } catch (error) {
    console.error("API Request Failed:", error);

    // Handle error response data for debugging
    if (error?.response) {
      console.error("Error Response Data:", error.response.data);
    }

    // toast.error("Error fetching co-applicant documents. Please try again.");
    return null;
  } finally {
    setLoading(false); // Set loading to false after the request completes
  }
};
