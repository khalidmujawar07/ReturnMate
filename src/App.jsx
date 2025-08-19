import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import RegistrationForm from "./components/user/RegistrationForm";
import LoginForm from "./components/user/LoginForm";
import AdminDashboard from "./components/admin/AdminDashboard";

function App() {
  return (
    <Router>
      <Routes>
        {/* Default page */}
        <Route path="/" element={<AdminDashboard />} />

        {/* Registration page */}
        <Route path="/register" element={<RegistrationForm />} />

        {/* Login page */}
        <Route path="/login" element={<LoginForm />} />
      </Routes>
    </Router>
  );
}

export default App;
