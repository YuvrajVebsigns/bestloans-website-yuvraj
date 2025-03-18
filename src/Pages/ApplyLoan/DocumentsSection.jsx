import React, { useState, useEffect } from "react";
import SEO from "../../Components/SEO";

const DocumentsSection = ({ applicantType, onFormChange }) => {
  // State for documents (Primary Applicant)
  const [documents, setDocuments] = useState([
    { document_type: "", document_proof_for: "", files: [] },
  ]);

  // State for Co-Applicant Documents
  const [documentsCoApplicant, setDocumentsCoApplicant] = useState([
    { document_type: "", document_proof_for: "", files: [] },
  ]);

  // 🔹 Handles file uploads for each document
  // const handleFileChange = (event, index, isCoApplicant = false) => {
  //   const selectedFiles = Array.from(event.target.files);
  //   console.log("Selected Files:", selectedFiles);

  //   const newDocuments = isCoApplicant
  //     ? [...documentsCoApplicant]
  //     : [...documents];

  //   // Function to get image dimensions
  //   const getImageDimensions = (file) => {
  //     return new Promise((resolve) => {
  //       const img = new Image();
  //       img.onload = () => {
  //         resolve({ width: img.width, height: img.height });
  //       };
  //       img.src = URL.createObjectURL(file);
  //     });
  //   };

  //   // Process files and update state
  //   Promise.all(
  //     selectedFiles.map(async (file, fileIndex) => {
  //       const { width, height } = await getImageDimensions(file);

  //       return {
  //         file_name: String(file.name),
  //         file_page: fileIndex + 1, // Convert file page into a number
  //         file_type: String(file.type),
  //         file_size: String(file.size),
  //         file_width: String(width),
  //         file_height: String(height),
  //         file_url: String(URL.createObjectURL(file)), // Convert to string explicitly
  //       };
  //     })
  //   ).then((filesData) => {
  //     newDocuments[index].files = filesData;

  //     console.log("Updated Documents:", JSON.stringify(newDocuments, null, 2)); // Log as a string for verification

  //     if (isCoApplicant) {
  //       setDocumentsCoApplicant(newDocuments);
  //     } else {
  //       setDocuments(newDocuments);
  //     }
  //   });
  // };
  const handleFileChange = (event, index, isCoApplicant = false) => {
    const selectedFiles = Array.from(event.target.files);
    console.log("Selected Files:", selectedFiles);

    const newDocuments = isCoApplicant
      ? [...documentsCoApplicant]
      : [...documents];

    // Function to get image dimensions
    const getImageDimensions = (file) => {
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          resolve({ width: img.width, height: img.height });
        };
        img.src = URL.createObjectURL(file);
      });
    };

    // Function to convert file to Base64
    const convertToBase64 = (file) => {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = (error) => reject(error);
      });
    };

    // Process files and update state
    Promise.all(
      selectedFiles.map(async (file, fileIndex) => {
        const { width, height } = await getImageDimensions(file);
        const base64Data = await convertToBase64(file);

        return {
          file_name: String(file.name),
          file_page: fileIndex + 1, // Convert file page into a number
          file_type: String(file.type),
          file_size: String(file.size),
          file_width: String(width),
          file_height: String(height),
          file_data: base64Data, // 🔥 Store Base64 data instead of file_url
        };
      })
    ).then((filesData) => {
      newDocuments[index].files = filesData;

      console.log("Updated Documents:", JSON.stringify(newDocuments, null, 2));

      if (isCoApplicant) {
        setDocumentsCoApplicant(newDocuments);
      } else {
        setDocuments(newDocuments);
      }
    });
  };

  // 🔹 Handles document type and proof selection
  const handleDocumentChange = (event, index, isCoApplicant = false) => {
    const { name, value } = event.target;
    console.log(
      `Document Change - Name: ${name}, Value: ${value}, Index: ${index}`
    );

    const newDocuments = isCoApplicant
      ? [...documentsCoApplicant]
      : [...documents];
    newDocuments[index][name] = value;

    if (isCoApplicant) {
      setDocumentsCoApplicant(newDocuments);
    } else {
      setDocuments(newDocuments);
    }
  };

  // 🔹 Synchronize form data with parent component
  useEffect(() => {
    onFormChange({
      documents: applicantType === "justMe" ? documents : documentsCoApplicant,
    });
  }, [documents, documentsCoApplicant, applicantType]);

  return (
    <div className="font-helvetica text-[18px]">
      {/* ✅ Add SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />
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
          <h2 className="text-2xl sm:text-4xl font-semibold text-gray-800 mb-4 text-center sm:text-left">
            Upload Applicant Documents
          </h2>
          <div className="border mb-6 sm:mb-10"></div>

          {documents.map((doc, index) => (
            <div
              key={index}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6"
            >
              {/* Document Type */}
              <div className="col-span-1">
                <label className="block font-medium mb-2">Document Type*</label>
                <select
                  name="document_type"
                  value={doc.document_type}
                  onChange={(e) => handleDocumentChange(e, index)}
                  className="w-full bg-white text-gray-700 h-[50px] sm:h-[67px] px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#BA8F40]"
                >
                  <option value="">Select Document Type</option>
                  <option value="PAN_CARD">PAN Card</option>
                  <option value="AADHAAR">Aadhaar</option>
                  <option value="DRIVING_LICENSE">Driving License</option>
                  <option value="PASSPORT">Passport</option>
                  <option value="VOTER_ID">Voter ID</option>
                  <option value="LIGHT_BILL">Light Bill</option>
                  <option value="RENT_AGGREMENT">Rent Agreement</option>
                  <option value="SALARY_SLIP">Salary Slip</option>
                  <option value="BANLANCE_SHEET">Balance Sheet</option>
                  <option value="PROFIT/LOSS_SHEET">Profit/Loss Sheet</option>
                  <option value="SIGNITURE">Signature</option>
                  <option value="BANK_STATEMENT">Bank Statement</option>
                  <option value="PASSPORT_SIZE_PHOTO">
                    Passport Size Photo
                  </option>
                  <option value="IT_RETURN">IT Return</option>
                  <option value="FORM_NO_16">Form No. 16</option>
                  <option value="BONUS">Bonus</option>
                </select>
              </div>

              {/* Document Proof For */}
              <div className="col-span-1">
                <label className="block font-medium mb-2">
                  Document Proof For*
                </label>
                <select
                  name="document_proof_for"
                  value={doc.document_proof_for}
                  onChange={(e) => handleDocumentChange(e, index)}
                  className="w-full bg-white text-gray-700 h-[50px] sm:h-[67px] px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#BA8F40]"
                >
                  <option value="">Select Proof Type</option>
                  <option value="PROOF_OF_IDENTITY">Proof of Identity</option>
                  <option value="PROOF_OF_ADDRESS">Proof of Address</option>
                  <option value="PROOF_OF_WORK">Proof of Work</option>
                  <option value="PROOF_OF_PASSPORT_SIZE_PHOTO">
                    Proof of Passport Size Photo
                  </option>
                  <option value="PROOF_OF_SIGNITURE">Proof of Signature</option>
                  <option value="PROOF_OF_BANK_STATEMENT">
                    Proof of Bank Statement
                  </option>
                </select>
              </div>

              {/* File Upload */}
              <div className="col-span-1">
                <label className="block font-medium mb-2">
                  Upload Document*
                </label>
                <input
                  type="file"
                  multiple
                  accept="image/*,application/pdf"
                  onChange={(e) => handleFileChange(e, index)}
                  className="w-full bg-white text-gray-700 h-[50px] sm:h-[67px] px-4 py-0 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#BA8F40] text-center"
                />
              </div>

              {/* File Preview */}
              <div className="col-span-1 sm:col-span-3 flex flex-wrap gap-2">
                {doc.files.map((file, i) => (
                  <div
                    key={i}
                    className="border p-2 rounded-md text-sm bg-white"
                  >
                    <p className="text-xs sm:text-sm font-medium">
                      {file.file_name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Add More Documents Button */}
          <div className="flex justify-center sm:justify-start">
            <button
              type="button"
              onClick={() =>
                setDocuments([
                  ...documents,
                  { document_type: "", document_proof_for: "", files: [] },
                ])
              }
              className="mt-4 text-white bg-[#33315B] px-6 py-2 rounded-md w-full sm:w-auto"
            >
              + Add More Documents
            </button>
          </div>
        </div>

        {/* Co-Applicant Section */}
        {applicantType !== "justMe" && (
          <div className="bg-gray-100 w-full max-w-[1100px] p-6 mt-10 mb-8">
            <h2 className="text-2xl sm:text-4xl font-semibold text-gray-800 mb-4 text-center sm:text-left">
              Upload Co-Applicant Documents
            </h2>
            <div className="border mb-6 sm:mb-10"></div>

            {documentsCoApplicant.map((doc, index) => (
              <div
                key={index}
                className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6"
              >
                {/* Document Type */}
                <div className="col-span-1">
                  <label className="block font-medium mb-2">
                    Document Type*
                  </label>
                  <select
                    name="document_type"
                    value={doc.document_type}
                    onChange={(e) => handleDocumentChange(e, index, true)}
                    className="w-full bg-white text-gray-700 h-[50px] sm:h-[67px] px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#BA8F40]"
                  >
                    <option value="">Select Document Type</option>
                    <option value="PAN_CARD">PAN Card</option>
                    <option value="AADHAAR">Aadhaar</option>
                    <option value="DRIVING_LICENSE">Driving License</option>
                    <option value="PASSPORT">Passport</option>
                    <option value="VOTER_ID">Voter ID</option>
                    <option value="LIGHT_BILL">Light Bill</option>
                    <option value="RENT_AGGREMENT">Rent Agreement</option>
                    <option value="SALARY_SLIP">Salary Slip</option>
                    <option value="BANLANCE_SHEET">Balance Sheet</option>
                    <option value="PROFIT/LOSS_SHEET">Profit/Loss Sheet</option>
                    <option value="SIGNITURE">Signature</option>
                    <option value="BANK_STATEMENT">Bank Statement</option>
                    <option value="PASSPORT_SIZE_PHOTO">
                      Passport Size Photo
                    </option>
                    <option value="IT_RETURN">IT Return</option>
                    <option value="FORM_NO_16">Form No. 16</option>
                    <option value="BONUS">Bonus</option>
                  </select>
                </div>

                {/* Document Proof For */}
                <div className="col-span-1">
                  <label className="block font-medium mb-2">
                    Document Proof For*
                  </label>
                  <select
                    name="document_proof_for"
                    value={doc.document_proof_for}
                    onChange={(e) => handleDocumentChange(e, index, true)}
                    className="w-full bg-white text-gray-700 h-[50px] sm:h-[67px] px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#BA8F40]"
                  >
                    <option value="">Select Proof Type</option>
                    <option value="PROOF_OF_IDENTITY">Proof of Identity</option>
                    <option value="PROOF_OF_ADDRESS">Proof of Address</option>
                    <option value="PROOF_OF_WORK">Proof of Work</option>
                    <option value="PROOF_OF_PASSPORT_SIZE_PHOTO">
                      Proof of Passport Size Photo
                    </option>
                    <option value="PROOF_OF_SIGNITURE">
                      Proof of Signature
                    </option>
                    <option value="PROOF_OF_BANK_STATEMENT">
                      Proof of Bank Statement
                    </option>
                  </select>
                </div>

                {/* File Upload */}
                <div className="col-span-1">
                  <label className="block font-medium mb-2">
                    Upload Document*
                  </label>
                  <input
                    type="file"
                    multiple
                    accept="image/*,application/pdf"
                    onChange={(e) => handleFileChange(e, index, true)}
                    className="w-full bg-white text-gray-700 h-[50px] sm:h-[67px] px-4 py-0 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#BA8F40] text-center"
                  />
                </div>

                {/* File Preview */}
                <div className="col-span-1 sm:col-span-3 flex flex-wrap gap-2">
                  {doc.files.map((file, i) => (
                    <div
                      key={i}
                      className="border p-2 rounded-md text-sm bg-white"
                    >
                      <p className="text-xs sm:text-sm font-medium">
                        {file.file_name}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Add More Documents Button */}
            <div className="flex justify-center sm:justify-start">
              <button
                type="button"
                onClick={() =>
                  setDocumentsCoApplicant([
                    ...documentsCoApplicant,
                    { document_type: "", document_proof_for: "", files: [] },
                  ])
                }
                className="mt-4 text-white bg-[#33315B] px-6 py-2 rounded-md w-full sm:w-auto"
              >
                + Add More Documents
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DocumentsSection;
