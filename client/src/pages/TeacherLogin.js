import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import the hook to navigate after login
import teacherLoginImage from "../assets/TeacherLogin.jpg"; // Ensure this is the correct path to your image
import axios from "../utils/axios"; // Custom axios instance

const TeacherLogin = () => {
  const [email, setEmail] = useState(""); // State for email
  const [password, setPassword] = useState(""); // State for password
  const [error, setError] = useState(""); // State for error message
  const [loading, setLoading] = useState(false); // State for loading
  const navigate = useNavigate(); // Hook to navigate after successful login

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Input validation
    if (!email || !password) {
      setError("Please fill out all fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email.");
      return;
    }

    setLoading(true); // Start loading

    try {
      const response = await axios.post("/auth/teacher-login", { email, password });

      if (response.data.success) {
        navigate("/teacher-dashboard"); // Redirect to dashboard
      } else {
        setError(response.data.message);
      }
    } catch (err) {
      console.error(err.response ? err.response.data : err); // Log full error
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false); // Stop loading
    }
  };

  return (
    <div className="flex h-screen w-full">
      {/* Left Image Section */}
      <div className="w-[50%] h-full relative">
        <img
          src={teacherLoginImage} // Ensure this path is correct
          alt="Teacher Login"
          className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500 ease-in-out"
        />
        <div className="absolute top-0 left-0 w-full h-full bg-black opacity-20"></div> {/* Slight Overlay for contrast */}
      </div>

      {/* Right Login Form Section */}
      <div className="w-[50%] bg-gradient-to-r from-indigo-100 via-pink-100 to-teal-100 flex flex-col items-center justify-center text-gray-800 p-10 relative z-10">
        <h1 className="text-5xl font-bold mb-6 text-center animate__animated animate__fadeIn">
          Teacher Login
        </h1>

        {/* Error Message */}
        {error && (
          <div className="bg-red-500 text-white py-2 px-4 rounded-md mb-4">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form className="w-full max-w-lg space-y-8 p-6 bg-white rounded-3xl shadow-xl opacity-95" onSubmit={handleSubmit}>
          <div className="mb-6">
            <label htmlFor="email" className="block text-lg font-medium text-gray-800">Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-4 rounded-2xl border border-gray-300 mt-2 focus:ring-4 focus:ring-indigo-300 transition-all duration-300"
              placeholder="Enter your email"
            />
          </div>

          <div className="mb-6">
            <label htmlFor="password" className="block text-lg font-medium text-gray-800">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-4 rounded-2xl border border-gray-300 mt-2 focus:ring-4 focus:ring-indigo-300 transition-all duration-300"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-500 to-green-500 text-white text-lg font-semibold hover:bg-gradient-to-l hover:from-blue-600 hover:to-green-600 transition duration-300 transform hover:scale-105"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-sm">
            Don't have an account?{" "}
            <a href="/teacher-register" className="text-teal-300 hover:text-teal-400 hover:underline">
              Register Here
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default TeacherLogin;
