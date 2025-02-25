import { authenticateApplicant } from "./api";
import { toast } from "react-toastify";

export const propertyDetails = async (formData, setLoading) => {
  setLoading(true);
  const publicId = localStorage.getItem("public_id");
  const jwtToken = localStorage.getItem("jwt_token");

  if (!publicId || !jwtToken) {
    toast.error("User authentication missing. Please log in again.");
    setLoading(false);
    return;
  }

  // Prepare the request data for property details
  const requestData = {
    property_location: formData.property_location || "",
    builder_name: formData.builder_name || "",
    property_name: formData.property_name || "",
  };

  try {
    const response = await authenticateApplicant(
      requestData,
      `/applicant/onboarding/${publicId}/property_details`,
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
      toast.success("Property details submitted successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Submission failed.");
      return false;
    }
  } catch (error) {
    console.error("API Error:", error);
    toast.error("Error submitting property details. Please try again.");
    return false;
  } finally {
    setLoading(false);
  }
};

export const getAppAndCoAppPropertyDetails = async (setLoading) => {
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
    // Call the API with the correct GET request format for fetching property details
    const response = await authenticateApplicant(
      {}, // Pass an empty object to avoid undefined issues
      `/applicant/onboarding/${publicId}/property_details`,
      "get"
    );

    // Log the complete API response
    console.log("API Response:", response);

    // Check for a successful response and ensure data is available
    if (response?.status === 200 && response?.data?.success) {
      // Check if the payload is non-empty
      const propertyDetails = response.data.payload;

      if (!propertyDetails || propertyDetails.length === 0) {
        // toast.error("No property details found.");
        console.error("No property details in the response.");
        return null; // Return null if no details are found
      }

      // toast.success("Applicant and Co-Applicant property details fetched successfully!");
      console.log("Fetched Property Details:", propertyDetails);
      return propertyDetails;
    } else {
      const errorMessage =
        response?.data?.message || "Failed to fetch property details.";
      // toast.error(errorMessage);
      console.error("API Response Error:", errorMessage);
      return null;
    }
  } catch (error) {
    console.error("API Request Failed:", error);

    if (error?.response) {
      console.error("Error Response Data:", error.response.data);
    }

    // toast.error("Error fetching applicant and co-applicant property details. Please try again.");
    return null;
  } finally {
    setLoading(false);
  }
};

