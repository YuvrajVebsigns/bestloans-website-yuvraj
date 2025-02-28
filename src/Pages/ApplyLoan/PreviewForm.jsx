import { IndianRupee } from "lucide-react";
import React, { useEffect } from "react";
import SEO from "../../Components/SEO";

const PreviewForm = ({
  applicantDetails,
  coApplicantDetails,
  addressDetails,
  coApplicantAddressDetails,
  employmentDetails,
  coApplicantemploymentDetails,
  bankDetails,
  coAppbankDetails,
  appCoAppropertyDetails,
  applicantDocumentDetails,
  coApplicantDocumentDetails,
}) => {
  useEffect(() => {
    console.log("✅ Applicant Details in PreviewForm:", applicantDetails);
    console.log(
      "✅ Co-Applicant Details in PreviewForm:",
      Array.isArray(coApplicantDetails) ? coApplicantDetails : "Not an array!"
    );
  }, [applicantDetails, coApplicantDetails]);
  useEffect(() => {
    const currentStep = localStorage.getItem("currentStep");
    const hasReloaded = localStorage.getItem("hasReloaded");
  
    if (currentStep === "6" && !hasReloaded) {
      localStorage.setItem("hasReloaded", "true");
      window.location.reload();
    }
  }, []);
  

  // Utility function to convert bytes to KB or MB
  const formatFileSize = (sizeInBytes) => {
    if (!sizeInBytes) return "N/A"; // Return "N/A" if no size is provided

    const size = parseInt(sizeInBytes, 10);

    if (size < 1024) {
      return `${size} Bytes`;
    } else if (size < 1048576) {
      return `${(size / 1024).toFixed(2)} KB`;
    } else {
      return `${(size / 1048576).toFixed(2)} MB`;
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-8 bg-white shadow-xl rounded-lg">
      {/* ✅ Add SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
        Loan Application Preview
      </h2>

      {/* Applicant Personal Details Table */}
      <div className="mb-8">
        <h3 className="text-2xl font-semibold text-gray-700 mb-6">
          Applicant Personal Details
        </h3>
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border-collapse border border-gray-300 bg-gray-50">
            <thead>
              <tr className="bg-gray-100">
                <th className="border px-6 py-3 text-left text-sm font-medium text-gray-600">
                  Parameter
                </th>
                <th className="border px-6 py-3 text-left text-sm font-medium text-gray-600">
                  Value
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Applicant Name</td>
                <td className="border px-6 py-3">
                  {`${applicantDetails.applicant_first_name || ""} ${
                    applicantDetails.applicant_middle_name || ""
                  } ${applicantDetails.applicant_last_name || ""}`.trim() ||
                    "N/A"}
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Gender</td>
                <td className="border px-6 py-3">
                  {applicantDetails?.applicant_gender || "N/A"}
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Marital Status</td>
                <td className="border px-6 py-3">
                  {applicantDetails?.applicant_marital_status || "N/A"}
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Dependent</td>
                <td className="border px-6 py-3">
                  {applicantDetails?.dependent !== undefined &&
                  applicantDetails?.dependent !== null
                    ? applicantDetails?.dependent
                    : "N/A"}
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Father Name</td>
                <td className="border px-6 py-3">
                  {`${applicantDetails.applicant_father_first_name || ""} ${
                    applicantDetails.applicant_father_middle_name || ""
                  } ${
                    applicantDetails.applicant_father_last_name || ""
                  }`.trim() || "N/A"}
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Nationality</td>
                <td className="border px-6 py-3">
                  {applicantDetails?.applicant_residence || "N/A"}
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Date of Birth</td>
                <td className="border px-6 py-3">
                  {applicantDetails?.applicant_DOB || "N/A"}
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Qualification</td>
                <td className="border px-6 py-3">
                  {applicantDetails?.applicant_qualification || "N/A"}
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">PAN Number</td>
                <td className="border px-6 py-3">
                  {applicantDetails?.applicant_pan_number || "N/A"}
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Monthly Income</td>
                <td className="border px-6 py-3">
                  {applicantDetails?.monthly_income || "N/A"}
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Monthly EMI</td>
                <td className="border px-6 py-3">
                  <div className="flex items-center">
                    <span>₹&nbsp;</span>
                    <span>{applicantDetails.monthly_emi || "N/A"}</span>
                  </div>
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Loan Amount</td>
                <td className="border px-6 py-3">
                  <div className="flex items-center">
                    <span>₹&nbsp;</span>
                    <span>{applicantDetails.loan_amount || "N/A"}</span>
                  </div>
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Partnered Bank</td>
                <td className="border px-6 py-3">
                  {applicantDetails?.bank_with_partner || "N/A"}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Co-Applicant Personal Details Table */}
      <div className="mb-8">
        <h3 className="text-2xl font-semibold text-gray-700 mb-6">
          Co-Applicant Personal Details
        </h3>
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border-collapse border border-gray-300 bg-gray-50">
            <thead>
              <tr className="bg-gray-100">
                <th className="border px-6 py-3 text-left text-sm font-medium text-gray-600">
                  Parameter
                </th>
                <th className="border px-6 py-3 text-left text-sm font-medium text-gray-600">
                  Value
                </th>
              </tr>
            </thead>
            <tbody>
              {coApplicantDetails.length > 0 ? (
                coApplicantDetails.map((coApplicant, index) => (
                  <React.Fragment key={index}>
                    <tr className="hover:bg-gray-100">
                      <td className="border px-6 py-3">Co-Applicant Name</td>
                      <td className="border px-6 py-3">
                        {`${coApplicant.co_applicant_first_name || ""} ${
                          coApplicant.co_applicant_middle_name || ""
                        } ${coApplicant.co_applicant_last_name || ""}`.trim() ||
                          "N/A"}
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-100">
                      <td className="border px-6 py-3">Email ID</td>
                      <td className="border px-6 py-3">
                        {coApplicant.co_applicant_email || "N/A"}
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-100">
                      <td className="border px-6 py-3">Mobile Number</td>
                      <td className="border px-6 py-3">
                        {`${coApplicant.co_applicant_isd_code || ""} ${
                          coApplicant.co_applicant_mobile || "N/A"
                        }`}
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-100">
                      <td className="border px-6 py-3">Gender</td>
                      <td className="border px-6 py-3">
                        {coApplicant.co_applicant_gender || "N/A"}
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-100">
                      <td className="border px-6 py-3">Marital Status</td>
                      <td className="border px-6 py-3">
                        {coApplicant.co_applicant_marital_status || "N/A"}
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-100">
                      <td className="border px-6 py-3">Father Name</td>
                      <td className="border px-6 py-3">
                        {`${coApplicant.co_applicant_father_first_name || ""} ${
                          coApplicant.co_applicant_father_middle_name || ""
                        } ${
                          coApplicant.co_applicant_father_last_name || ""
                        }`.trim() || "N/A"}
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-100">
                      <td className="border px-6 py-3">Nationality</td>
                      <td className="border px-6 py-3">
                        {coApplicant.co_applicant_residence || "N/A"}
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-100">
                      <td className="border px-6 py-3">Date of Birth</td>
                      <td className="border px-6 py-3">
                        {coApplicant.co_applicant_DOB || "N/A"}
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-100">
                      <td className="border px-6 py-3">Qualification</td>
                      <td className="border px-6 py-3">
                        {coApplicant.co_applicant_qualification || "N/A"}
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-100">
                      <td className="border px-6 py-3">PAN Number</td>
                      <td className="border px-6 py-3">
                        {coApplicant.co_applicant_pan_number || "N/A"}
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-100">
                      <td className="border px-6 py-3">
                        Relation With Applicant
                      </td>
                      <td className="border px-6 py-3">
                        {coApplicant.co_applicant_relationship || "N/A"}
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-100">
                      <td className="border px-6 py-3">Monthly Income</td>
                      <td className="border px-6 py-3">
                        <div className="flex items-center">
                          <span>₹&nbsp;</span>
                          <span>{coApplicant.monthly_income || "N/A"}</span>
                        </div>
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-100">
                      <td className="border px-6 py-3">Monthly EMI</td>
                      <td className="border px-6 py-3">
                        <div className="flex items-center">
                          <span>₹&nbsp;</span>
                          <span>{coApplicant.monthly_emi || "N/A"}</span>
                        </div>
                      </td>
                    </tr>
                  </React.Fragment>
                ))
              ) : (
                <tr>
                  <td className="border px-6 py-3 text-center" colSpan="2">
                    No Co-Applicants Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Applicant Address Details Table */}
      <div className="mb-8">
        <h3 className="text-2xl font-semibold text-gray-700 mb-6">
          Applicant Address Details
        </h3>
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border-collapse border border-gray-300 bg-gray-50">
            <thead>
              <tr className="bg-gray-100">
                <th className="border px-6 py-3 text-left text-sm font-medium text-gray-600">
                  Parameter
                </th>
                <th className="border px-6 py-3 text-left text-sm font-medium text-gray-600">
                  Value
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Applicant Address Type</td>
                <td className="border px-6 py-3">
                  {addressDetails?.address_type || "N/A"}
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Address Type Category</td>
                <td className="border px-6 py-3">
                  {addressDetails?.address_type_category || "N/A"}
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Applicant Address</td>
                <td className="border px-6 py-3">
                  {addressDetails?.flat_door_no || "N/A"},{" "}
                  {addressDetails?.building_name || "N/A"},{" "}
                  {addressDetails?.road || "N/A"},{" "}
                  {addressDetails?.city || "N/A"},{" "}
                  {addressDetails?.district || "N/A"},{" "}
                  {addressDetails?.state || "N/A"},{" "}
                  {addressDetails?.country || "N/A"}
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">PIN Code</td>
                <td className="border px-6 py-3">
                  {addressDetails?.pincode || "N/A"}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Co-Applicant Address Details Table */}
      <div className="mb-8">
        <h3 className="text-2xl font-semibold text-gray-700 mb-6">
          Co-Applicant Address Details
        </h3>
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border-collapse border border-gray-300 bg-gray-50">
            <thead>
              <tr className="bg-gray-100">
                <th className="border px-6 py-3 text-left text-sm font-medium text-gray-600">
                  Parameter
                </th>
                <th className="border px-6 py-3 text-left text-sm font-medium text-gray-600">
                  Value
                </th>
              </tr>
            </thead>
            <tbody>
              {coApplicantDetails.length > 0 ? (
                coApplicantDetails.map((coApplicant, index) => (
                  <React.Fragment key={index}>
                    <tr className="hover:bg-gray-100">
                      <td className="border px-6 py-3">
                        Co-Applicant Address Type
                      </td>
                      <td className="border px-6 py-3">
                        {coApplicantAddressDetails?.address_type || "N/A"}
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-100">
                      <td className="border px-6 py-3">
                        Address Type Category
                      </td>
                      <td className="border px-6 py-3">
                        {coApplicantAddressDetails?.address_type_category ||
                          "N/A"}
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-100">
                      <td className="border px-6 py-3">Applicant Address</td>
                      <td className="border px-6 py-3">
                        {coApplicantAddressDetails?.flat_door_no || "N/A"},
                        {coApplicantAddressDetails?.building_name || "N/A"},
                        {coApplicantAddressDetails?.road || "N/A"},
                        {coApplicantAddressDetails?.city || "N/A"},
                        {coApplicantAddressDetails?.district || "N/A"},
                        {coApplicantAddressDetails?.state || "N/A"},
                        {coApplicantAddressDetails?.country || "N/A"}
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-100">
                      <td className="border px-6 py-3">PIN Code</td>
                      <td className="border px-6 py-3">
                        {coApplicantAddressDetails?.pincode || "N/A"}
                      </td>
                    </tr>
                  </React.Fragment>
                ))
              ) : (
                <tr>
                  <td className="border px-6 py-3 text-center" colSpan="2">
                    No Co-Applicants Address Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Applicant Employment Details Table */}
      <div className="mb-8">
        <h3 className="text-2xl font-semibold text-gray-700 mb-6">
          Applicant Employment Details
        </h3>
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border-collapse border border-gray-300 bg-gray-50">
            <thead>
              <tr className="bg-gray-100">
                <th className="border px-6 py-3 text-left text-sm font-medium text-gray-600">
                  Parameter
                </th>
                <th className="border px-6 py-3 text-left text-sm font-medium text-gray-600">
                  Value
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Applicant Occupation</td>
                <td className="border px-6 py-3">
                  {employmentDetails?.occupation || "N/A"}
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Employer Name</td>
                <td className="border px-6 py-3">
                  {employmentDetails?.employer_name || "N/A"}
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Designation</td>
                <td className="border px-6 py-3">
                  {employmentDetails?.designation || "N/A"}
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Department</td>
                <td className="border px-6 py-3">
                  {employmentDetails?.department || "N/A"}
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Retirement Age</td>
                <td className="border px-6 py-3">
                  {employmentDetails?.retirement_age || "N/A"}
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Employer Phone</td>
                <td className="border px-6 py-3">
                  {employmentDetails?.employer_phone || "N/A"}
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Employer Email</td>
                <td className="border px-6 py-3">
                  {employmentDetails?.employer_email || "N/A"}
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">
                  Total Experience (in Years)
                </td>
                <td className="border px-6 py-3">
                  {employmentDetails?.total_experince || "N/A"} Year(s)
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Office Address</td>
                <td className="border px-6 py-3">
                  {employmentDetails?.unit_no || "N/A"},{" "}
                  {employmentDetails?.building_name || "N/A"},{" "}
                  {employmentDetails?.road || "N/A"},{" "}
                  {employmentDetails?.city || "N/A"},{" "}
                  {employmentDetails?.district || "N/A"},{" "}
                  {employmentDetails?.state || "N/A"},{" "}
                  {employmentDetails?.country || "N/A"}
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">PIN Code</td>
                <td className="border px-6 py-3">
                  {employmentDetails?.pincode || "N/A"}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        {/* Co-Applicant Employment Details Table */}
        <div className="mb-8 mt-8">
          <h3 className="text-2xl font-semibold text-gray-700 mb-6">
            Co-Applicant Employment Details
          </h3>
          <div className="overflow-x-auto">
            <table className="min-w-full table-auto border-collapse border border-gray-300 bg-gray-50">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border px-6 py-3 text-left text-sm font-medium text-gray-600">
                    Parameter
                  </th>
                  <th className="border px-6 py-3 text-left text-sm font-medium text-gray-600">
                    Value
                  </th>
                </tr>
              </thead>
              <tbody>
                {coApplicantDetails.length > 0 ? (
                  coApplicantDetails.map((coApplicant, index) => (
                    <React.Fragment key={index}>
                      <tr className="hover:bg-gray-100">
                        <td className="border px-6 py-3">
                          Co-Applicant Occupation
                        </td>
                        <td className="border px-6 py-3">
                          {coApplicantemploymentDetails?.occupation || "N/A"}
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-100">
                        <td className="border px-6 py-3">Employer Name</td>
                        <td className="border px-6 py-3">
                          {coApplicantemploymentDetails?.employer_name || "N/A"}
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-100">
                        <td className="border px-6 py-3">Designation</td>
                        <td className="border px-6 py-3">
                          {coApplicantemploymentDetails?.designation || "N/A"}
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-100">
                        <td className="border px-6 py-3">Department</td>
                        <td className="border px-6 py-3">
                          {coApplicantemploymentDetails?.department || "N/A"}
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-100">
                        <td className="border px-6 py-3">Retirement Age</td>
                        <td className="border px-6 py-3">
                          {coApplicantemploymentDetails?.retirement_age ||
                            "N/A"}
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-100">
                        <td className="border px-6 py-3">Employer Phone</td>
                        <td className="border px-6 py-3">
                          {coApplicantemploymentDetails?.employer_phone ||
                            "N/A"}
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-100">
                        <td className="border px-6 py-3">Employer Email</td>
                        <td className="border px-6 py-3">
                          {coApplicantemploymentDetails?.employer_email ||
                            "N/A"}
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-100">
                        <td className="border px-6 py-3">
                          Total Experience (in Years)
                        </td>
                        <td className="border px-6 py-3">
                          {coApplicantemploymentDetails?.total_experince ||
                            "N/A"}{" "}
                          Year(s)
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-100">
                        <td className="border px-6 py-3">Office Address</td>
                        <td className="border px-6 py-3">
                          {coApplicantemploymentDetails?.unit_no || "N/A"},{" "}
                          {coApplicantemploymentDetails?.building_name || "N/A"}
                          , {coApplicantemploymentDetails?.road || "N/A"},{" "}
                          {coApplicantemploymentDetails?.city || "N/A"},{" "}
                          {coApplicantemploymentDetails?.district || "N/A"},{" "}
                          {coApplicantemploymentDetails?.state || "N/A"},{" "}
                          {coApplicantemploymentDetails?.country || "N/A"}
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-100">
                        <td className="border px-6 py-3">PIN Code</td>
                        <td className="border px-6 py-3">
                          {coApplicantemploymentDetails?.pincode || "N/A"}
                        </td>
                      </tr>
                    </React.Fragment>
                  ))
                ) : (
                  <tr>
                    <td className="border px-6 py-3 text-center" colSpan="2">
                      No Co-Applicants Address Found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {/* Applicant Bank Details Table */}
      <div className="mb-8">
        <h3 className="text-2xl font-semibold text-gray-700 mb-6">
          Applicant Bank Details
        </h3>
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border-collapse border border-gray-300 bg-gray-50">
            <thead>
              <tr className="bg-gray-100">
                <th className="border px-6 py-3 text-left text-sm font-medium text-gray-600">
                  Parameter
                </th>
                <th className="border px-6 py-3 text-left text-sm font-medium text-gray-600">
                  Value
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Applicant Bank Name</td>
                <td className="border px-6 py-3">
                  {bankDetails?.bank_name || "N/A"}
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Bank Account Type</td>
                <td className="border px-6 py-3">
                  {bankDetails?.bank_account_type || "N/A"}
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Account Holder Name</td>
                <td className="border px-6 py-3">
                  {bankDetails?.name || "N/A"}
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Bank Account Number</td>
                <td className="border px-6 py-3">
                  {bankDetails?.bank_account_no || "N/A"}
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Bank IFSC NUmber</td>
                <td className="border px-6 py-3">
                  {bankDetails?.bank_ifsc || "N/A"}
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Bank MICR NUmber</td>
                <td className="border px-6 py-3">
                  {bankDetails?.bank_micr || "N/A"}
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Bank Address</td>
                <td className="border px-6 py-3">
                  {bankDetails?.bank_address || "N/A"}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        {/* Co-Applicant Employment Details Table */}
        <div className="mb-8 mt-8">
          <h3 className="text-2xl font-semibold text-gray-700 mb-6">
            Co-Applicant Bank Details
          </h3>
          <div className="overflow-x-auto">
            <table className="min-w-full table-auto border-collapse border border-gray-300 bg-gray-50">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border px-6 py-3 text-left text-sm font-medium text-gray-600">
                    Parameter
                  </th>
                  <th className="border px-6 py-3 text-left text-sm font-medium text-gray-600">
                    Value
                  </th>
                </tr>
              </thead>
              <tbody>
                {coApplicantDetails.length > 0 ? (
                  coApplicantDetails.map((coApplicant, index) => (
                    <React.Fragment key={index}>
                      <tr className="hover:bg-gray-100">
                        <td className="border px-6 py-3">
                          Applicant Bank Name
                        </td>
                        <td className="border px-6 py-3">
                          {coAppbankDetails?.bank_name || "N/A"}
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-100">
                        <td className="border px-6 py-3">Bank Account Type</td>
                        <td className="border px-6 py-3">
                          {coAppbankDetails?.bank_account_type || "N/A"}
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-100">
                        <td className="border px-6 py-3">
                          Account Holder Name
                        </td>
                        <td className="border px-6 py-3">
                          {coAppbankDetails?.name || "N/A"}
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-100">
                        <td className="border px-6 py-3">
                          Bank Account Number
                        </td>
                        <td className="border px-6 py-3">
                          {coAppbankDetails?.bank_account_no || "N/A"}
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-100">
                        <td className="border px-6 py-3">Bank IFSC NUmber</td>
                        <td className="border px-6 py-3">
                          {coAppbankDetails?.bank_ifsc || "N/A"}
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-100">
                        <td className="border px-6 py-3">Bank MICR NUmber</td>
                        <td className="border px-6 py-3">
                          {coAppbankDetails?.bank_micr || "N/A"}
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-100">
                        <td className="border px-6 py-3">Bank Address</td>
                        <td className="border px-6 py-3">
                          {coAppbankDetails?.bank_address || "N/A"}
                        </td>
                      </tr>
                    </React.Fragment>
                  ))
                ) : (
                  <tr>
                    <td className="border px-6 py-3 text-center" colSpan="2">
                      No Co-Applicants Address Found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {/* Applicant & Co-Applicant Property Details */}
      <div className="mb-8 mt-8">
        <h3 className="text-2xl font-semibold text-gray-700 mb-6">
          Property Details
        </h3>
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border-collapse border border-gray-300 bg-gray-50">
            <thead>
              <tr className="bg-gray-100">
                <th className="border px-6 py-3 text-left text-sm font-medium text-gray-600">
                  Parameter
                </th>
                <th className="border px-6 py-3 text-left text-sm font-medium text-gray-600">
                  Value
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Property Location</td>
                <td className="border px-6 py-3">
                  {appCoAppropertyDetails?.property_location || "N/A"}
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Builder Name</td>
                <td className="border px-6 py-3">
                  {appCoAppropertyDetails?.builder_name || "N/A"}
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="border px-6 py-3">Property Name</td>
                <td className="border px-6 py-3">
                  {appCoAppropertyDetails?.property_name || "N/A"}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      {/* Applicant Employment Details Table */}
      <div className="mb-8">
        <h3 className="text-2xl font-semibold text-gray-700 mb-6">
          Applicant Documents Details
        </h3>
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border-collapse border border-gray-300 bg-gray-50">
            <thead>
              <tr className="bg-gray-100">
                <th className="border px-6 py-3 text-left text-sm font-medium text-gray-600">
                  Parameter
                </th>
                <th className="border px-6 py-3 text-left text-sm font-medium text-gray-600">
                  Value
                </th>
              </tr>
            </thead>
            <tbody>
              {applicantDocumentDetails.length > 0 ? (
                applicantDocumentDetails.map((doc, index) => (
                  <React.Fragment key={index}>
                    <tr className="hover:bg-gray-100">
                      <td className="border px-6 py-3 font-bold">
                        <span className="text-xl">Document {index + 1}</span>
                      </td>
                      <td className="border px-6 py-3" colSpan="2"></td>
                    </tr>
                    <tr className="hover:bg-gray-100">
                      <td className="border px-6 py-3">Document Type</td>
                      <td className="border px-6 py-3">
                        {doc.document_type || "N/A"}
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-100">
                      <td className="border px-6 py-3">Document Proof For</td>
                      <td className="border px-6 py-3">
                        {doc.document_proof_for || "N/A"}
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-100">
                      <td className="border px-6 py-3">File Name</td>
                      <td className="border px-6 py-3">
                        {doc.file_name || "N/A"}
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-100">
                      <td className="border px-6 py-3">File Type</td>
                      <td className="border px-6 py-3">
                        {doc.file_type || "N/A"}
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-100">
                      <td className="border px-6 py-3">File Size</td>
                      <td className="border px-6 py-3">
                        {formatFileSize(doc.file_size) || "N/A"}
                      </td>
                    </tr>
                    <tr className="hover:bg-gray-100">
                      <td className="border px-6 py-3">Document</td>
                      <td className="border px-6 py-3">
                        {doc.file_url ? (
                          <button
                            onClick={() => window.open(doc.file_url, "_blank")}
                            className="text-blue-500 hover:text-blue-700"
                          >
                            View Document
                          </button>
                        ) : (
                          "N/A"
                        )}
                      </td>
                    </tr>
                  </React.Fragment>
                ))
              ) : (
                <tr>
                  <td className="border px-6 py-3 text-center" colSpan="2">
                    No Documents Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {/* Co-Applicant Employment Details Table */}
        <div className="mb-8 mt-8">
          <h3 className="text-2xl font-semibold text-gray-700 mb-6">
            Co-Applicant Documents Details
          </h3>
          <div className="overflow-x-auto">
            <table className="min-w-full table-auto border-collapse border border-gray-300 bg-gray-50">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border px-6 py-3 text-left text-sm font-medium text-gray-600">
                    Parameter
                  </th>
                  <th className="border px-6 py-3 text-left text-sm font-medium text-gray-600">
                    Value
                  </th>
                </tr>
              </thead>
              <tbody>
                {coApplicantDocumentDetails.length > 0 ? (
                  coApplicantDocumentDetails.map((doc, index) => (
                    <React.Fragment key={index}>
                      <tr className="hover:bg-gray-100">
                        <td className="border px-6 py-3 font-bold">
                          <span className="text-xl">Document {index + 1}</span>
                        </td>
                        <td className="border px-6 py-3" colSpan="2"></td>
                      </tr>
                      <tr className="hover:bg-gray-100">
                        <td className="border px-6 py-3">Document Type</td>
                        <td className="border px-6 py-3">
                          {doc.document_type || "N/A"}
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-100">
                        <td className="border px-6 py-3">Document Proof For</td>
                        <td className="border px-6 py-3">
                          {doc.document_proof_for || "N/A"}
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-100">
                        <td className="border px-6 py-3">File Name</td>
                        <td className="border px-6 py-3">
                          {doc.file_name || "N/A"}
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-100">
                        <td className="border px-6 py-3">File Type</td>
                        <td className="border px-6 py-3">
                          {doc.file_type || "N/A"}
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-100">
                        <td className="border px-6 py-3">File Size</td>
                        <td className="border px-6 py-3">
                          {formatFileSize(doc.file_size) || "N/A"}
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-100">
                        <td className="border px-6 py-3">Document</td>
                        <td className="border px-6 py-3">
                          {doc.file_url ? (
                            <button
                              onClick={() =>
                                window.open(doc.file_url, "_blank")
                              }
                              className="text-blue-500 hover:text-blue-700"
                            >
                              View Document
                            </button>
                          ) : (
                            "N/A"
                          )}
                        </td>
                      </tr>
                    </React.Fragment>
                  ))
                ) : (
                  <tr>
                    <td className="border px-6 py-3 text-center" colSpan="2">
                      No Co-Applicant Documents Found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreviewForm;
