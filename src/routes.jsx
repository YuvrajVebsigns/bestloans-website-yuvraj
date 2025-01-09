import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './Pages/HomePage/HomePage';
import HomeLoanCalculator from './Pages/Calculator/HomeLoanCalculator';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/loan-calculator" element={<HomeLoanCalculator />} />
    </Routes>
  );
};

export default AppRoutes;
