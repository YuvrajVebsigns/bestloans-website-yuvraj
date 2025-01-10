import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './Pages/HomePage/HomePage';
import HomeLoanCalculator from './Pages/Calculator/HomeLoanCalculator';
import FAQs from './Pages/FAQs/FAQs';
import ApplyLoan from './Pages/ApplyLoan/ApplyLoan';
import ApplyLoanBanner from './Components/ApplyLoanBanner';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/loan-calculator" element={<HomeLoanCalculator />} />
      <Route path="/faqs" element={<FAQs />} />
      <Route path="/apply-loan" element={<ApplyLoan />} />
      <Route path="/banner" element={<ApplyLoanBanner />} />
    </Routes>
  );
};

export default AppRoutes;
