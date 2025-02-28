import React from 'react';
import { motion } from 'framer-motion';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
ChartJS.register(ArcElement, Tooltip, Legend);

import 'chart.js/auto';
import SEO from '../../Components/SEO';

const CreditDonutChart = () => {
  const data = {
    labels: ['Loan Amount', 'Total Interest', 'Processing Fee'],
    datasets: [
      {
        data: [100000, 3832, 0],
        backgroundColor: ['#FFA500', '#7B61FF', '#00CFFF'],
        hoverBackgroundColor: ['#FFA500', '#7B61FF', '#00CFFF'],
      },
    ],
  };

  const options = {
    cutout: '70%',
    plugins: {
      legend: {
        display: false,
      },
    },
  };

  return (
    <div className="bg-blue-50 py-10">
      {/* ✅ Add SEO Component */}
      <SEO
        title="Best Home Loans in India - Compare & Apply Online | BestLoans"
        description="Find the best home loan offers with low interest rates. Compare and apply online for instant approval and flexible repayment plans."
        keywords="home loans, mortgage, finance, low interest home loans, best loans, apply loan online"
        canonical="https://bestloans.co.in/"
      />
      <div className="container mx-auto flex flex-col md:flex-row items-center">
        {/* Left Section - Chart */}
        <div className="pl-8 flex justify-center items-center mb-6 md:mb-0">
          <div className="relative">
            <Doughnut data={data} options={options} className="h-[45vh] md:h-[130vh] w-full md:w-[590px]" />
            <div className="absolute inset-0 flex flex-col justify-center items-center">
              <span className="text-2xl font-bold">₹ 1,03,832</span>
            </div>
          </div>
        </div>

        {/* Right Section: Content */}
        <div className="md:w-1/2 mt-8 md:mt-0 md:pl-10">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Your Monthly Loan EMI
          </h2>
          <p className="text-xl text-blue-600 font-bold mb-6">₹ 8,653</p>
          <ul className="text-gray-700 space-y-2 mb-6">
            <li className="flex items-center">
              <span className="w-4 h-4 rounded-full bg-orange-500 mr-2"></span>
              <span>Loan Amount: ₹ 1,00,000</span>
            </li>
            <li className="flex items-center">
              <span className="w-4 h-4 rounded-full bg-purple-500 mr-2"></span>
              <span>Total Interest: ₹ 3,832</span>
            </li>
            <li className="flex items-center">
              <span className="w-4 h-4 rounded-full bg-cyan-500 mr-2"></span>
              <span>Processing Fee: ₹ 0</span>
            </li>
          </ul>
          
        </div>
      </div>
    </div>
  );
};

export default CreditDonutChart;
