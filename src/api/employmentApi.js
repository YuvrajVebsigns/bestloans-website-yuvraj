import { authenticateApplicant } from "./api";
import { toast } from "react-toastify";


export const applicantEmploymentDetails = async (formData, setLoading) => {
    setLoading(true);
    const publicId = localStorage.getItem("public_id");
    const jwtToken = localStorage.getItem("jwt_token");
  
    if (!publicId || !jwtToken) {
      toast.error("User authentication missing. Please log in again.");
      setLoading(false);
      return;
    }
  
    // Prepare the request data for employment details
    const requestData = {
      occupation: formData.occupation || "",
      employer_name: formData.employer_name || "",
      designation: formData.designation || "",
      department: formData.department || "",
      retirement_age: formData.retirement_age || "",
      employer_phone: formData.employer_phone || "",
      employer_email: formData.employer_email || "",
      total_experince: formData.total_experince || "",
      unit_no: formData.unit_no || "",
      building_name: formData.building_name || "",
      road: formData.road || "",
      city: formData.city || "",
      district: formData.district || "",
      state: formData.state || "",
      country: formData.country || "",
      pincode: formData.pincode || "",
    };
  
    try {
      const response = await authenticateApplicant(
        requestData,
        `/applicant/onboarding/${publicId}/employemnt_details`,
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
        toast.success("Employment details submitted successfully!");
        return true;
      } else {
        toast.error(response.data.message || "Submission failed.");
        return false;
      }
    } catch (error) {
      console.error("API Error:", error);
      toast.error("Error submitting employment details. Please try again.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  export const getApplicantEmploymentDetails = async (setLoading) => {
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
      // Call the API with the correct GET request format for fetching employment details
      const response = await authenticateApplicant(
        {}, // Pass an empty object to avoid undefined issues
        `/applicant/onboarding/${publicId}/employemnt_details`,
        "get"
      );
  
      // Log the complete API response
      console.log("API Response:", response);
  
      // Check for a successful response and ensure data is available
      if (response?.status === 200 && response?.data?.success) {
        // Check if the payload is non-empty
        const employmentDetails = response.data.payload;
  
        if (!employmentDetails || employmentDetails.length === 0) {
          // toast.error("No employment details found.");
          console.error("No employment details in the response.");
          return null; // Return null if no details are found
        }
  
        // toast.success("Applicant employment details fetched successfully!");
        console.log("Fetched Applicant Employment Details:", employmentDetails);
        return employmentDetails;
      } else {
        const errorMessage =
          response?.data?.message || "Failed to fetch employment details.";
        // toast.error(errorMessage);
        console.error("API Response Error:", errorMessage);
        return null;
      }
    } catch (error) {
      console.error("API Request Failed:", error);
  
      if (error?.response) {
        console.error("Error Response Data:", error.response.data);
      }
  
      // toast.error("Error fetching applicant employment details. Please try again.");
      return null;
    } finally {
      setLoading(false);
    }
  };
  
  
  export const coApplicantEmploymentDetails = async (formData, setLoading) => {
    setLoading(true);

    const publicId = localStorage.getItem("public_id"); // Get public_id from localStorage
    const coApplicantId = localStorage.getItem("co_applicant_id"); // Get co_applicant_id from localStorage
    const jwtToken = localStorage.getItem("jwt_token");

    if (!publicId || !coApplicantId || !jwtToken) {
        toast.error("Authentication missing. Please log in again.");
        setLoading(false);
        return;
    }

    // Prepare request data for co-applicant's employment details
    const requestData = {
        co_applicant_id: coApplicantId, // Bind co_applicant_id
        occupation: formData.occupation || "",
        employer_name: formData.employer_name || "",
        designation: formData.designation || "",
        department: formData.department || "",
        retirement_age: formData.retirement_age || "",
        employer_phone: formData.employer_phone || "",
        employer_email: formData.employer_email || "",
        total_experince: formData.total_experince || "",
        unit_no: formData.unit_no || "",
        building_name: formData.building_name || "",
        road: formData.road || "",
        city: formData.city || "",
        district: formData.district || "",
        state: formData.state || "",
        country: formData.country || "",
        pincode: formData.pincode || ""
    };

    try {
        const response = await authenticateApplicant(
            requestData,
            `/applicant/onboarding/${publicId}/co_applicant/employemnt_details`, // Bind public_id in URL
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
            toast.success("Co-applicant employment details submitted successfully!");
            return true;
        } else {
            toast.error(response.data.message || "Submission failed.");
            return false;
        }
    } catch (error) {
        console.error("API Error:", error);
        toast.error("Error submitting co-applicant employment details. Please try again.");
        return false;
    } finally {
        setLoading(false);
    }
};

export const getCoApplicantEmploymentDetails = async (setLoading) => {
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
    // Call the API with the correct GET request format for fetching co-applicant employment details
    const response = await authenticateApplicant(
      {}, // Pass an empty object to avoid undefined issues
      `/applicant/onboarding/${publicId}/co_applicant/employemnt_details`,
      "get"
    );

    // Log the complete API response
    console.log("API Response:", response);

    // Check for a successful response and ensure data is available
    if (response?.status === 200 && response?.data?.success) {
      // Check if the payload is non-empty
      const employmentDetails = response.data.payload;

      if (!employmentDetails || employmentDetails.length === 0) {
        // toast.error("No employment details found.");
        console.error("No employment details in the response.");
        return null; // Return null if no details are found
      }

      // toast.success("Co-Applicant employment details fetched successfully!");
      console.log("Fetched Co-Applicant Employment Details:", employmentDetails);
      return employmentDetails;
    } else {
      const errorMessage =
        response?.data?.message || "Failed to fetch co-applicant employment details.";
      // toast.error(errorMessage);
      console.error("API Response Error:", errorMessage);
      return null;
    }
  } catch (error) {
    console.error("API Request Failed:", error);

    if (error?.response) {
      console.error("Error Response Data:", error.response.data);
    }

    // toast.error("Error fetching co-applicant employment details. Please try again.");
    return null;
  } finally {
    setLoading(false);
  }
};

  

