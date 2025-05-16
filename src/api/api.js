// import axios from "axios";

// // Adjust baseURL according to the port your backend is running on
// const API = axios.create({
//   // baseURL: "https://admin.bestloans.co.in", // Update this base URL to match your backend URL
//   baseURL: "http://localhost:8080", // Update this base URL to match your backend URL
// });

// // Example for fetching data from the root ("/")
// export const fetchData = (path = "/") => API.get(path); // Allow dynamic path extension

// /*
// Example API Calls for Specific Routes
// Assuming you want to interact with specific routes in your backend:
// */

// /**
//  * **Applicant Authentication**
//  */
// // export const authenticateApplicant = (data, path = '/applicant/auth', method) =>
// //   API[method](path, data);
// // export const authenticateApplicant = (
// //   data,
// //   path = "/applicant/auth",
// //   method
// // ) => {
// //   const jwtToken = localStorage.getItem("jwt_token")?.trim(); // Fetch token from localStorage

// //   return API[method](path, data, {
// //     headers: {
// //       "Content-Type": "application/json",
// //       "x-auth-token": jwtToken, // Attach token here
// //     },
// //   });
// // };

// export const authenticateApplicant = (data, path, method) => {
//   const jwtToken = localStorage.getItem("jwt_token")?.trim();

//   const config = {
//     headers: {
//       "Content-Type": "application/json",
//       "x-auth-token": jwtToken, // Attach token correctly
//     },
//   };

//   if (method === "get") {
//     config.params = data; // Correct way to pass query params in GET
//     return API.get(path, config);
//   } else {
//     return API[method](path, data, config);
//   }
// };

// /**
//  * **Applicant Onboarding**
//  */
// export const onboardApplicant = (data, path = "/applicant", method) =>
//   API[method](path, data);

// /**
//  * **Admin Authentication**
//  */
// export const authenticateAdmin = (data, path = "/admin/auth", method) =>
//   API[method](path, data);

// /**
//  * **Admin Dashboard API (Supports both GET & POST)**
//  */
// export const fetchAdminDashboard = (
//   path = "/admin/dashboard",
//   method,
//   data = {}
// ) => API[method](path, data);
import axios from "axios";

// Adjust baseURL according to your backend
const API = axios.create({
  baseURL: "https://admin.bestloans.co.in", // Update this with your actual backend URL
  // baseURL: "http://localhost:8080", // Update this with your actual backend URL
});

let refreshTimer;

/**
 * 🔁 Auto Refresh Token Before Expiry (29 mins after issue)
 */
const refreshSessionBeforeExpiry = async () => {
  clearTimeout(refreshTimer);

  try {
    const refreshToken = localStorage.getItem("refresh_token")?.trim();
    if (!refreshToken) return;

    const refreshResponse = await axios.post(
      "https://admin.bestloans.co.in/applicant/auth/refresh_session",
      // "http://localhost:8080/applicant/auth/refresh_session",
      { token: refreshToken }
    );

    const newToken = refreshResponse.data.jwt_token;
    localStorage.setItem("jwt_token", newToken);

    // Schedule next refresh 1 min before 30-minute expiry
    refreshTimer = setTimeout(refreshSessionBeforeExpiry, 29 * 60 * 1000);
  } catch (error) {
    console.error("Auto-refresh failed:", error);
    localStorage.removeItem("jwt_token");
    localStorage.removeItem("refresh_token");
    window.location.href = "/login";
  }
};

// Call auto-refresh when app loads (if refresh_token exists)
if (localStorage.getItem("refresh_token")) {
  refreshSessionBeforeExpiry();
}

/**
 * 🔹 Request Interceptor: Attaches JWT token to every request
 */
API.interceptors.request.use(
  (config) => {
    const jwtToken = localStorage.getItem("jwt_token")?.trim();
    if (jwtToken) {
      config.headers["x-auth-token"] = jwtToken; // Attach token
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * 🔹 Response Interceptor: Handles token expiration and refresh
 */
API.interceptors.response.use(
  (response) => response, // Return response if successful
  async (error) => {
    const originalRequest = error.config;

    // If token expired (401 Unauthorized) and it’s not a retry
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Get refresh token
        const refreshToken = localStorage.getItem("refresh_token")?.trim();
        if (!refreshToken) throw new Error("No refresh token available");

        // Request new token using refresh token
        const refreshResponse = await axios.post(
          // "http://localhost:8080/applicant/auth/refresh_session",
          "https://admin.bestloans.co.in/applicant/auth/refresh_session",
          { token: refreshToken }
        );

        const newToken = refreshResponse.data.jwt_token;
        localStorage.setItem("jwt_token", newToken); // Save new token

        // Reset auto-refresh timer
        refreshSessionBeforeExpiry();

        // Update the original request with new token and retry
        originalRequest.headers["x-auth-token"] = newToken;
        return API(originalRequest);
      } catch (refreshError) {
        console.error("Token refresh failed:", refreshError);

        // If refresh fails, clear tokens and force logout
        localStorage.removeItem("jwt_token");
        localStorage.removeItem("refresh_token");
        window.location.href = "/login"; // Redirect to login
      }
    }

    return Promise.reject(error);
  }
);

/**
 * **🔹 General API Call Function**
 */
export const authenticateApplicant = (data, path, method) => {
  const config = {
    headers: { "Content-Type": "application/json" },
  };

  return method === "get"
    ? API.get(path, { ...config, params: data })
    : API[method](path, data, config);
};

/**
 * **🔹 Other API Functions**
 */
export const onboardApplicant = (data, path = "/applicant", method) =>
  API[method](path, data);

export const authenticateAdmin = (data, path = "/admin/auth", method) =>
  API[method](path, data);

export const fetchAdminDashboard = (
  path = "/admin/dashboard",
  method,
  data = {}
) => API[method](path, data);

export default API; // Export the Axios instance
