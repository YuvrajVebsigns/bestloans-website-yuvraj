import React, { useState } from "react";
import SEO from "./SEO";

const Calendar = ({ onDateSelect }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [viewMode, setViewMode] = useState("days"); // "days", "months", "years"

  const daysInMonth = (month, year) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (month, year) => new Date(year, month, 1).getDay();

  const daysOfWeek = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  const days = daysInMonth(currentMonth, currentYear);
  const leadingEmptyDays = firstDayOfMonth(currentMonth, currentYear);

  const handlePrev = (e) => {
    e.preventDefault(); // Prevent default form submission or reload

    if (viewMode === "days") {
      if (currentMonth === 0) {
        setCurrentMonth(11);
        setCurrentYear((prev) => prev - 1);
      } else {
        setCurrentMonth((prev) => prev - 1);
      }
    } else if (viewMode === "months") {
      setCurrentYear((prev) => prev - 1);
    } else if (viewMode === "years") {
      setCurrentYear((prev) => prev - 10);
    }
  };

  const handleDateClick = (day) => {
    const selectedDate = new Date(currentYear, currentMonth, day);
  
    // ✅ Fix: Get local YYYY-MM-DD format instead of UTC shifted date
    const formattedDate = selectedDate.toLocaleDateString("en-CA");
  
    if (onDateSelect) {
      onDateSelect(formattedDate); // Pass formatted date
    }
  };
  
  

  const handleNext = (e) => {
    e.preventDefault(); // Prevent default form submission or reload

    if (viewMode === "days") {
      if (currentMonth === 11) {
        setCurrentMonth(0);
        setCurrentYear((prev) => prev + 1);
      } else {
        setCurrentMonth((prev) => prev + 1);
      }
    } else if (viewMode === "months") {
      setCurrentYear((prev) => prev + 1);
    } else if (viewMode === "years") {
      setCurrentYear((prev) => prev + 10);
    }
  };

  const handleHeaderClick = () => {
    if (viewMode === "days") {
      setViewMode("months");
    } else if (viewMode === "months") {
      setViewMode("years");
    }
  };

  const handleMonthClick = (month) => {
    setCurrentMonth(month);
    setViewMode("days");
  };

  const handleYearClick = (year) => {
    setCurrentYear(year);
    setViewMode("months");
  };

  const today = new Date();

  // return (
  //   <div className="w-80 h-auto bg-white border rounded-md shadow-md p-4 font-helvetica">
  //     {/* ✅ Add SEO Component */}
  //     <SEO
  //       title="Best Home Loans in India - Compare & Apply Online | BestLoans"
  //       description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
  //       keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
  //       canonical="https://bestloans.co.in/"
  //     />
  //     {/* Header */}
  //     <div className="flex justify-between items-center mb-4 bg-[#33315B] px-3 py-2">
  //       <button
  //         onClick={handlePrev}
  //         className="p-2 bg-white h-8 w-8 flex items-center justify-center hover:bg-gray-300"
  //       >
  //         &lt;
  //       </button>
  //       <h2
  //         className="text-lg font-semibold text-white cursor-pointer "
  //         onClick={handleHeaderClick}
  //       >
  //         {viewMode === "days" &&
  //           new Date(currentYear, currentMonth).toLocaleString("default", {
  //             month: "long",
  //             year: "numeric",
  //           })}
  //         {viewMode === "months" && currentYear}
  //         {viewMode === "years" &&
  //           `${currentYear - (currentYear % 10)} - ${
  //             currentYear - (currentYear % 10) + 9
  //           }`}
  //       </h2>
  //       <button
  //         onClick={handleNext}
  //         className="p-2 bg-white h-8 w-8 flex items-center justify-center hover:bg-gray-300"
  //       >
  //         &gt;
  //       </button>
  //     </div>

  //     {/* Content */}
  //     <div>
  //       {viewMode === "days" && (
  //         <>
  //           {/* Days of Week */}
  //           <div className="grid grid-cols-7 text-center text-gray-700 font-medium mb-2">
  //             {daysOfWeek.map((day, index) => (
  //               <div key={index}>{day}</div>
  //             ))}
  //           </div>
  //           {/* Days */}
  //           <div className="grid grid-cols-7 text-center">
  //             {/* Empty slots for leading days */}
  //             {Array.from({ length: leadingEmptyDays }).map((_, index) => (
  //               <div key={index} className="p-2"></div>
  //             ))}
  //             {/* Actual days */}
  //             {Array.from({ length: days }).map((_, index) => {
  //               const day = index + 1;
  //               const isToday =
  //                 day === today.getDate() &&
  //                 currentMonth === today.getMonth() &&
  //                 currentYear === today.getFullYear();
  //               return (
  //                 <div
  //                   key={index}
  //                   className={`p-2 cursor-pointer transition-all duration-300 ease-in-out ${
  //                     isToday
  //                       ? "bg-[#33315B] text-white"
  //                       : "hover:bg-[#33315B] text-gray-800 bg-gray-400 border-2 border-white hover:text-white"
  //                   }`}
  //                   onClick={() => handleDateClick(day)}
  //                 >
  //                   {day}
  //                 </div>
  //               );
  //             })}
  //           </div>
  //         </>
  //       )}

  //       {viewMode === "months" && (
  //         <div className="grid grid-cols-4 gap-4">
  //           {Array.from({ length: 12 }).map((_, index) => (
  //             <div
  //               key={index}
  //               className="p-2 text-center cursor-pointer hover:bg-[#33315B] hover:text-white rounded"
  //               onClick={() => handleMonthClick(index)}
  //             >
  //               {new Date(0, index).toLocaleString("default", {
  //                 month: "short",
  //               })}
  //             </div>
  //           ))}
  //         </div>
  //       )}

  //       {viewMode === "years" && (
  //         <div className="grid grid-cols-4 gap-4">
  //           {Array.from({ length: 10 }).map((_, index) => (
  //             <div
  //               key={index}
  //               className="p-2 text-center cursor-pointer hover:bg-[#33315B] hover:text-white rounded"
  //               onClick={() =>
  //                 handleYearClick(currentYear - (currentYear % 10) + index)
  //               }
  //             >
  //               {currentYear - (currentYear % 10) + index}
  //             </div>
  //           ))}
  //         </div>
  //       )}
  //     </div>
  //   </div>
  // );
  return (
    <div className="w-full min-w-[300px] max-w-xs sm:max-w-sm md:max-w-md bg-white border rounded-md shadow-md p-4 font-helvetica">
      {/* ✅ Add SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />
      
      {/* Header */}
      <div className="flex justify-between items-center mb-4 bg-[#33315B] px-3 py-2">
        <button
          onClick={handlePrev}
          className="p-2 bg-white h-8 w-8 flex items-center justify-center hover:bg-gray-300"
        >
          &lt;
        </button>
        <h2
          className="text-lg sm:text-xl font-semibold text-white cursor-pointer"
          onClick={handleHeaderClick}
        >
          {viewMode === "days" &&
            new Date(currentYear, currentMonth).toLocaleString("default", {
              month: "long",
              year: "numeric",
            })}
          {viewMode === "months" && currentYear}
          {viewMode === "years" &&
            `${currentYear - (currentYear % 10)} - ${
              currentYear - (currentYear % 10) + 9
            }`}
        </h2>
        <button
          onClick={handleNext}
          className="p-2 bg-white h-8 w-8 flex items-center justify-center hover:bg-gray-300"
        >
          &gt;
        </button>
      </div>
  
      {/* Content */}
      <div>
        {viewMode === "days" && (
          <>
            {/* Days of Week */}
            <div className="grid grid-cols-7 text-center text-gray-700 font-medium mb-2">
              {daysOfWeek.map((day, index) => (
                <div key={index} className="text-xs sm:text-sm">
                  {day}
                </div>
              ))}
            </div>
            {/* Days */}
            <div className="grid grid-cols-7 text-center">
              {/* Empty slots for leading days */}
              {Array.from({ length: leadingEmptyDays }).map((_, index) => (
                <div key={index} className="p-2"></div>
              ))}
              {/* Actual days */}
              {Array.from({ length: days }).map((_, index) => {
                const day = index + 1;
                const isToday =
                  day === today.getDate() &&
                  currentMonth === today.getMonth() &&
                  currentYear === today.getFullYear();
                return (
                  <div
                    key={index}
                    className={`p-2 sm:p-3 cursor-pointer transition-all duration-300 ease-in-out text-xs sm:text-sm rounded-md ${
                      isToday
                        ? "bg-[#33315B] text-white"
                        : "hover:bg-[#33315B] text-gray-800 bg-gray-400 border-2 border-white hover:text-white"
                    }`}
                    onClick={() => handleDateClick(day)}
                  >
                    {day}
                  </div>
                );
              })}
            </div>
          </>
        )}
  
        {viewMode === "months" && (
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-4">
            {Array.from({ length: 12 }).map((_, index) => (
              <div
                key={index}
                className="p-2 text-center cursor-pointer hover:bg-[#33315B] hover:text-white rounded text-sm sm:text-base"
                onClick={() => handleMonthClick(index)}
              >
                {new Date(0, index).toLocaleString("default", {
                  month: "short",
                })}
              </div>
            ))}
          </div>
        )}
  
        {viewMode === "years" && (
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-4">
            {Array.from({ length: 10 }).map((_, index) => (
              <div
                key={index}
                className="p-2 text-center cursor-pointer hover:bg-[#33315B] hover:text-white rounded text-sm sm:text-base"
                onClick={() =>
                  handleYearClick(currentYear - (currentYear % 10) + index)
                }
              >
                {currentYear - (currentYear % 10) + index}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
  
};

export default Calendar;
