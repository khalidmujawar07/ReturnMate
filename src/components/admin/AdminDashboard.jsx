// AdminDashboard.jsx
import React, { useState, useEffect } from "react";
import "./AdminDashboard.css";
import { FaEdit, FaTrash } from "react-icons/fa";
import AddUser from "./AddUser";
import UserForm from "./EditUser";
import api from "../../api/api"; // ✅ centralized axios instance

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [searchField, setSearchField] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddUser, setShowAddUser] = useState(false);
  const [showEditUser, setShowEditUser] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch Users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await api.get("/users"); // 👈 backend endpoint
      setUsers(response.data);
    } catch (error) {
      console.error("❌ Error fetching users:", error);
      alert("Failed to load users.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Delete User
  const deleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await api.delete(`/users/${id}`);
      alert("✅ User deleted successfully!");
      fetchUsers(); // refresh list
    } catch (error) {
      console.error("❌ Error deleting user:", error);
      alert("Failed to delete user.");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ✅ Filtered users logic
  const filteredUsers = users.filter((user) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();

    if (searchField === "all") {
      return (
        user.firstName.toLowerCase().includes(query) ||
        user.lastName.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query) ||
        user.phone.toLowerCase().includes(query) ||
        user.gender.toLowerCase().includes(query) ||
        user.status.toLowerCase().includes(query)
      );
    } else {
      return user[searchField]?.toLowerCase().includes(query);
    }
  });

  return (
    <div className="dashboard-container">
      <div className="dashboard-box">
        {/* 🔹 Header with Add User */}
        <div className="dashboard-header">
          <h2 className="dashboard-heading">Admin Dashboard</h2>
          <button className="add-user-btn" onClick={() => setShowAddUser(true)}>
            Add User
          </button>
        </div>

        {/* 🔍 Search Bar */}
        <div className="search-bar">
          <select
            value={searchField}
            onChange={(e) => setSearchField(e.target.value)}
          >
            <option value="all">Search All Fields</option>
            <option value="firstName">First Name</option>
            <option value="lastName">Last Name</option>
            <option value="email">Email</option>
            <option value="phone">Phone Number</option>
            <option value="gender">Gender</option>
            <option value="status">Status</option>
          </select>

          <input
            type="text"
            placeholder={`Search by ${searchField === "all" ? "any field" : searchField}`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* 📊 Users Table */}
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Phone Number</th>
              <th>Gender</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="7" style={{ textAlign: "center" }}>Loading...</td>
              </tr>
            ) : filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.firstName}</td>
                  <td>{user.lastName}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>{user.gender}</td>
                  <td>
                    <span className={`status-badge ${user.status?.toLowerCase()}`}>
                      {user.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="update-btn"
                        onClick={() => {
                          setSelectedUser(user);
                          setShowEditUser(true);
                        }}
                      >
                        <FaEdit className="btn-icon" />
                      </button>
                      <button
                        className="delete-btn"
                        onClick={() => deleteUser(user.id)}
                      >
                        <FaTrash className="btn-icon" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={{ textAlign: "center" }}>
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 🔹 Add User Popup */}
      {showAddUser && (
        <div className="popup-overlay">
          <div className="popup-box">
            <button className="popup-close" onClick={() => setShowAddUser(false)}>✖</button>
            <AddUser onUserAdded={fetchUsers} /> {/* ✅ refresh after add */}
          </div>
        </div>
      )}

      {/* 🔹 Edit User Popup */}
      {showEditUser && (
        <div className="popup-overlay">
          <div className="popup-box">
            <button className="popup-close" onClick={() => setShowEditUser(false)}>✖</button>
            <UserForm user={selectedUser} onUserUpdated={fetchUsers} /> {/* ✅ refresh after edit */}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;




























































