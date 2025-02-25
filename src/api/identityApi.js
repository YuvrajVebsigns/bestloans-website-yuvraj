import { authenticateApplicant } from "./api";
import { toast } from "react-toastify";

export const applicantIdentityDetails = async (formData, setLoading) => {
  setLoading(true);
  const publicId = localStorage.getItem("public_id");
  const jwtToken = localStorage.getItem("jwt_token");

  if (!publicId || !jwtToken) {
    toast.error("User authentication missing. Please log in again.");
    setLoading(false);
    return;
  }

  const requestData = { ...formData };

  try {
    const response = await authenticateApplicant(
      requestData,
      `/applicant/onboarding/${publicId}/identity`,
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
      toast.success("Personal details submitted successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Submission failed.");
      return false;
    }
  } catch (error) {
    console.error("API Error:", error);
    toast.error("Error submitting details. Please try again.");
    return false;
  } finally {
    setLoading(false);
  }
};

export const getApplicantIdentityDetails = async (setLoading) => {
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
    // Call the API with the correct GET request format
    const response = await authenticateApplicant(
      {}, // Pass an empty object to avoid undefined issues
      `/applicant/onboarding/${publicId}/identity`,
      "get"
    );

    // Log the complete API response
    console.log("API Response:", response);

    // Check for a successful response and ensure data is available
    if (response?.status === 200 && response?.data?.success) {
      // Check if the payload is non-empty
      const identityDetails = response.data.payload;

      if (!identityDetails || identityDetails.length === 0) {
        // toast.error("No identity details found.");
        console.error("No identity details in the response.");
        return null; // Return null if no details are found
      }

      // toast.success("Applicant identity details fetched successfully!");
      console.log("Fetched Applicant Identity Details:", identityDetails);
      return identityDetails;
    } else {
      const errorMessage =
        response?.data?.message || "Failed to fetch details.";
      // toast.error(errorMessage);
      console.error("API Response Error:", errorMessage);
      return null;
    }
  } catch (error) {
    console.error("API Request Failed:", error);

    if (error?.response) {
      console.error("Error Response Data:", error.response.data);
    }

    // toast.error("Error fetching applicant identity details. Please try again.");
    return null;
  } finally {
    setLoading(false);
  }
};

export const coApplicantIdentityDetails = async (formData, setLoading) => {
  setLoading(true);
  const publicId = localStorage.getItem("public_id");
  const jwtToken = localStorage.getItem("jwt_token");

  if (!publicId || !jwtToken) {
    toast.error("User authentication missing. Please log in again.");
    setLoading(false);
    return;
  }

  // Ensure ISD code is set correctly
  const requestData = {
    ...formData,
    co_applicant_isd_code: formData.co_applicant_isd_code || "+91", // Ensure it's not empty
  };

  try {
    const response = await authenticateApplicant(
      requestData,
      `/applicant/onboarding/${publicId}/co_applicant/identity`,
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
      // Store the co_applicant_id only if it doesn't already exist
      const existingCoApplicantId = localStorage.getItem("co_applicant_id");
      if (!existingCoApplicantId) {
        localStorage.setItem(
          "co_applicant_id",
          response.data.payload.co_applicant_id
        );
      }

      toast.success("Co-applicant identity details submitted successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Submission failed.");
      return false;
    }
  } catch (error) {
    console.error("API Error:", error);
    toast.error("Error submitting details. Please try again.");
    return false;
  } finally {
    setLoading(false);
  }
};

export const getCoApplicantIdentityDetails = async (setLoading) => {
  setLoading(true);

  const publicId = localStorage.getItem("public_id")?.trim();
  const jwtToken = localStorage.getItem("jwt_token")?.trim();

  console.log("Stored JWT Token:", jwtToken);
  console.log("Stored Public ID:", publicId);

  if (!publicId || !jwtToken) {
    // toast.error("User authentication missing. Please log in again.");
    console.error("Authentication missing. Public ID or JWT Token not found.");
    setLoading(false);
    return [];
  }

  try {
    // Call the API with the correct GET request format
    const response = await authenticateApplicant(
      {}, // Pass an empty object to avoid undefined issues
      `/applicant/onboarding/${publicId}/co_applicant/identity`,
      "get"
    );

    // Log the complete API response
    console.log("API Response:", response);

    // Check for a successful response and ensure data is available
    if (response?.status === 200 && response?.data?.success) {
      let identityDetails = response.data.payload;

      if (!identityDetails || identityDetails.length === 0) {
        // toast.error("No identity details found.");
        console.error("No identity details in the response.");
        return []; // Return an empty array instead of null
      }

      // Filter unique entries based on co_applicant_email
      identityDetails = identityDetails.filter(
        (item, index, self) =>
          index ===
          self.findIndex((t) => t.co_applicant_email === item.co_applicant_email)
      );

      // toast.success("Co-Applicant identity details fetched successfully!");
      console.log("Fetched Applicant Identity Details:", identityDetails);
      return identityDetails;
    } else {
      const errorMessage =
        response?.data?.message || "Failed to fetch details.";
      // toast.error(errorMessage);
      console.error("API Response Error:", errorMessage);
      return [];
    }
  } catch (error) {
    console.error("API Request Failed:", error);

    if (error?.response) {
      console.error("Error Response Data:", error.response.data);
      // toast.error(error.response.data?.message || "Server error occurred.");
    } else {
      // toast.error("Error fetching applicant identity details. Please try again.");
    }

    return [];
  } finally {
    setLoading(false);
  }
};

export const submitLoanApplication = async (setLoading) => {
  setLoading(true);
  const publicId = localStorage.getItem("public_id");
  const jwtToken = localStorage.getItem("jwt_token");

  if (!publicId || !jwtToken) {
    toast.error("User authentication missing. Please log in again.");
    setLoading(false);
    return;
  }

  const requestData = {
    isApplicationSubmited: true,
  };

  try {
    const response = await authenticateApplicant(
      requestData,
      `/applicant/onboarding/${publicId}/submit/application`,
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
      toast.success("Loan application submitted successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Submission failed.");
      return false;
    }
  } catch (error) {
    console.error("API Error:", error);
    toast.error("Error submitting application. Please try again.");
    return false;
  } finally {
    setLoading(false);
  }
};

