// src/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "https://localhost:5001/api", // 👈 change to your .NET Core backend API base URL
  headers: {
    "Content-Type": "application/json",
  },
});

// Optional: add interceptors for auth tokens later
// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

export default api;


