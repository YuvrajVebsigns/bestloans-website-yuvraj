import { authenticateApplicant } from "./api";
import { toast } from "react-toastify";


export const applicantAddress = async (formData, setLoading) => {
    setLoading(true);
    const publicId = localStorage.getItem("public_id");
    const jwtToken = localStorage.getItem("jwt_token");
  
    if (!publicId || !jwtToken) {
      toast.error("User authentication missing. Please log in again.");
      setLoading(false);
      return;
    }
  
    // Prepare the request data for address
    const requestData = {
      payload: [
        {
          address_type: formData.address_type || "RESIDENTIAL", // Default to RESIDENTIAL if not provided
          address_type_category: formData.address_type_category || "PERMANENT", // Default to PERMANENT if not provided
          flat_door_no: formData.flat_door_no || "",
          building_name: formData.building_name || "",
          road: formData.road || "",
          city: formData.city || "",
          district: formData.district || "",
          state: formData.state || "",
          country: formData.country || "",
          pin_code: formData.pin_code || "",
        },
      ],
    };
  
    try {
      const response = await authenticateApplicant(
        requestData,
        `/applicant/onboarding/${publicId}/address`,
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
        toast.success("Address details submitted successfully!");
        return true;
      } else {
        toast.error(response.data.message || "Submission failed.");
        return false;
      }
    } catch (error) {
      console.error("API Error:", error);
      toast.error("Error submitting address details. Please try again.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  export const getApplicantAddress = async (setLoading) => {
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
      // Call the API with the correct GET request format for fetching address
      const response = await authenticateApplicant(
        {}, // Pass an empty object to avoid undefined issues
        `/applicant/onboarding/${publicId}/address`,
        "get"
      );
  
      // Log the complete API response
      console.log("API Response:", response);
  
      // Check for a successful response and ensure data is available
      if (response?.status === 200 && response?.data?.success) {
        // Check if the payload is non-empty
        const addressDetails = response.data.payload;
  
        if (!addressDetails || addressDetails.length === 0) {
          // toast.error("No address details found.");
          console.error("No address details in the response.");
          return null; // Return null if no details are found
        }
  
        // toast.success("Applicant address details fetched successfully!");
        console.log("Fetched Applicant Address Details:", addressDetails);
        return addressDetails;
      } else {
        const errorMessage =
          response?.data?.message || "Failed to fetch address details.";
        // toast.error(errorMessage);
        console.error("API Response Error:", errorMessage);
        return null;
      }
    } catch (error) {
      console.error("API Request Failed:", error);
  
      if (error?.response) {
        console.error("Error Response Data:", error.response.data);
      }
  
      // toast.error("Error fetching applicant address details. Please try again.");
      return null;
    } finally {
      setLoading(false);
    }
  };
  

  export const coApplicantAddress = async (formData, setLoading) => {
    setLoading(true);
    
    const publicId = localStorage.getItem("public_id"); // Get public_id from localStorage
    const coApplicantId = localStorage.getItem("co_applicant_id"); // Get co_applicant_id from localStorage
    const jwtToken = localStorage.getItem("jwt_token");
  
    if (!publicId || !coApplicantId || !jwtToken) {
      toast.error("Authentication missing. Please log in again.");
      setLoading(false);
      return;
    }
  
    // Prepare the request data for co-applicant's address
    const requestData = {
      payload: [
        {
          address_type: formData.address_type || "RESIDENTIAL", // Default to RESIDENTIAL if not provided
          address_type_category: formData.address_type_category || "PERMANENT", // Default to PERMANENT if not provided
          flat_door_no: formData.flat_door_no || "",
          building_name: formData.building_name || "",
          road: formData.road || "",
          city: formData.city || "",
          district: formData.district || "",
          state: formData.state || "",
          country: formData.country || "",
          pin_code: formData.pin_code || "",
          co_applicant_id: coApplicantId, // Include co_applicant_id in the payload
        },
      ],
    };
  
    try {
      const response = await authenticateApplicant(
        requestData,
        `/applicant/onboarding/${publicId}/co_applicant/address`, // Include public_id in the URL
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
        toast.success("Co-applicant address details submitted successfully!");
        return true;
      } else {
        toast.error(response.data.message || "Submission failed.");
        return false;
      }
    } catch (error) {
      console.error("API Error:", error);
      toast.error("Error submitting co-applicant address details. Please try again.");
      return false;
    } finally {
      setLoading(false);
    }
  };
  
  export const getCoApplicantAddress = async (setLoading) => {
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
      // Call the API with the correct GET request format for fetching co-applicant address
      const response = await authenticateApplicant(
        {}, // Pass an empty object to avoid undefined issues
        `/applicant/onboarding/${publicId}/co_applicant/address`, // Correct API endpoint for co-applicant
        "get"
      );
  
      // Log the complete API response
      console.log("API Response:", response);
  
      // Check for a successful response and ensure data is available
      if (response?.status === 200 && response?.data?.success) {
        // Check if the payload is non-empty
        const coApplicantAddressDetails = response.data.payload;
  
        if (!coApplicantAddressDetails || coApplicantAddressDetails.length === 0) {
          // toast.error("No co-applicant address details found.");
          console.error("No co-applicant address details in the response.");
          return null; // Return null if no details are found
        }
  
        // toast.success("Co-applicant address details fetched successfully!");
        console.log("Fetched Co-Applicant Address Details:", coApplicantAddressDetails);
        return coApplicantAddressDetails;
      } else {
        const errorMessage =
          response?.data?.message || "Failed to fetch co-applicant address details.";
        // toast.error(errorMessage);
        console.error("API Response Error:", errorMessage);
        return null;
      }
    } catch (error) {
      console.error("API Request Failed:", error);
  
      if (error?.response) {
        console.error("Error Response Data:", error.response.data);
      }
  
      // toast.error("Error fetching co-applicant address details. Please try again.");
      return null;
    } finally {
      setLoading(false);
    }
  };
  
