import React, { useState } from "react";
import {
  TextField,
  Button,
  Typography,
  IconButton,
  InputAdornment,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useFormik } from "formik";
import * as Yup from "yup";
import api from "../../api/api" // 👈 import centralized axios instance
import "./Form.css";

// ✅ Yup validation schema
const validationSchema = Yup.object({
  username: Yup.string()
    .required("Username is required")
    .min(4, "Username must be at least 4 characters"),
  password: Yup.string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
});

const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);

  // ✅ Formik setup
  const formik = useFormik({
    initialValues: {
      username: "",
      password: "",
    },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        // ✅ API call
        const response = await api.post("/auth/login", values); // Adjust endpoint as needed
        console.log("Login Success:", response.data);

        // Optional: save token if returned by backend
        if (response.data.token) {
          localStorage.setItem("token", response.data.token);
        }

        alert("✅ Login successful!");
        resetForm();
      } catch (error) {
        console.error("❌ Login Error:", error.response?.data || error.message);
        alert("❌ Login failed! Please check your credentials.");
      }
    },
    onReset: () => {
      formik.setValues({ username: "", password: "" });
    },
  });

  return (
    <div className="form-container">
      <div className="form-box">
        <Typography
          className="form-heading"
          variant="h4"
          align="center"
          gutterBottom
          sx={{
            fontWeight: "bold",
            color: "primary.main",
            letterSpacing: 1,
          }}
        >
          Login
        </Typography>

        <form
          onSubmit={formik.handleSubmit}
          onReset={formik.handleReset}
          className="form-content"
        >
          {/* Username */}
          <div className="form-row">
            <TextField
              fullWidth
              label="Username"
              name="username"
              value={formik.values.username}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.username && Boolean(formik.errors.username)}
              helperText={formik.touched.username && formik.errors.username}
              variant="outlined"
              sx={{ flex: 1 }}
            />
          </div>

          {/* Password */}
          <div className="form-row">
            <TextField
              fullWidth
              type={showPassword ? "text" : "password"}
              label="Password"
              name="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.password && Boolean(formik.errors.password)}
              helperText={formik.touched.password && formik.errors.password}
              variant="outlined"
              sx={{ flex: 1 }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </div>

          {/* Buttons */}
          <div className="form-actions">
            <Button
              type="submit"
              variant="contained"
              color="primary"
              sx={{ borderRadius: 3, px: 4, py: 1.2, fontWeight: "bold" }}
            >
              Login
            </Button>
            <Button
              type="reset"
              variant="outlined"
              color="secondary"
              sx={{ borderRadius: 3, px: 4, py: 1.2, fontWeight: "bold" }}
            >
              Reset
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
