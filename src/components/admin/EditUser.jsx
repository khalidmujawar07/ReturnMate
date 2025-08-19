import React, { useState, useEffect } from "react";
import axios from "axios";
import "./AdminDashboard.css";

const UserForm = ({ user, onUpdate }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    gender: "",
    status: "Pending",
  });

  // ✅ Pre-fill user details
  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        phone: user.phone || "",
        gender: user.gender || "",
        status: user.status || "Pending",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === "status" && type === "checkbox") {
      setFormData((prev) => ({ ...prev, status: checked ? "Active" : "Pending" }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user?._id) {
      alert("User ID not found!");
      return;
    }

    try {
      // ✅ API call (PUT update)
      const res = await axios.put(`http://localhost:5000/api/users/${user._id}`, formData);

      alert("User updated successfully!");
      console.log("API Response:", res.data);

      // ✅ Inform parent to refresh list
      if (onUpdate) {
        onUpdate(res.data); 
      }
    } catch (error) {
      console.error("Error updating user:", error);
      alert("Failed to update user!");
    }
  };

  return (
    <div className="add-user-form">
      <h3>Edit User</h3>
      <form onSubmit={handleSubmit}>
        
        <label>First Name</label>
        <input
          type="text"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
          required
        />

        <label>Last Name</label>
        <input
          type="text"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label>Phone Number</label>
        <input
          type="text"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <label>Gender</label>
        <input
          type="text"
          name="gender"
          value={formData.gender}
          onChange={handleChange}
        />

        {/* ✅ Status Checkbox */}
        <label>Status</label>
        <div className="status-checkbox">
          <label>
            <input
              type="checkbox"
              name="status"
              checked={formData.status === "Active"}
              onChange={handleChange}
            />
            Active
          </label>
        </div>

        <button type="submit" className="submit-btn">Save User</button>
      </form>
    </div>
  );
};

export default UserForm;
