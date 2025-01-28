import axios from 'axios';

// Adjust baseURL according to the port your backend is running on
const API = axios.create({
  baseURL: 'http://localhost:8080', // Update this base URL to match your backend URL
});

// Example for fetching data from the root ("/")
export const fetchData = (path = '/') => API.get(path); // Allow dynamic path extension

/* 
Example API Calls for Specific Routes
Assuming you want to interact with specific routes in your backend:
*/

/**
 * **Applicant Authentication**
 */
export const authenticateApplicant = (data, path = '/applicant/auth', method) => 
  API[method](path, data);

/**
 * **Applicant Onboarding**
 */
export const onboardApplicant = (data, path = '/applicant', method) => 
  API[method](path, data);

/**
 * **Admin Authentication**
 */
export const authenticateAdmin = (data, path = '/admin/auth', method) => 
  API[method](path, data);

/**
 * **Admin Dashboard API (Supports both GET & POST)**
 */
export const fetchAdminDashboard = (path = '/admin/dashboard', method, data = {}) => 
  API[method](path, data);
