import React, { useState } from "react";
import teacherRegisterImage from "../assets/TeacherRegister.jpg"; // Ensure this is the correct path to your image
import axios from "../utils/axios"; // Import the custom axios instance

const TeacherRegister = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Validation
    if (!name || !email || !password) {
      setError("All fields are required.");
      setLoading(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email.");
      setLoading(false);
      return;
    }

    const teacherData = { name, email, password, role: "teacher" };

    try {
      const response = await axios.post("/auth/teacher-register", teacherData);

      if (response.data.success) {
        setSuccess("Teacher registered successfully!");
        setError(""); // Clear any previous errors
      } else {
        setError(response.data.message || "Something went wrong.");
        setSuccess(""); // Clear any previous success messages
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
      setSuccess(""); // Clear any previous success messages
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-full">
      <div className="w-[45%] h-full relative">
        <img
          src={teacherRegisterImage}
          alt="Teacher Register"
          className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500 ease-in-out"
        />
        <div className="absolute top-0 left-0 w-full h-full bg-black opacity-30"></div>
      </div>

      <div className="w-[55%] bg-gradient-to-br from-yellow-50 to-red-50 flex flex-col items-center justify-center text-gray-800 p-6 relative z-10">
        <h1 className="text-5xl font-extrabold text-center mb-8 text-gray-800 animate__animated animate__fadeIn">
          Teacher Registration
        </h1>

        {success && (
          <div className="bg-green-500 text-white py-2 px-4 rounded-md mb-4">
            {success}
          </div>
        )}
        {error && (
          <div className="bg-red-500 text-white py-2 px-4 rounded-md mb-4">
            {error}
          </div>
        )}

        <form
          className="w-full max-w-md space-y-6 bg-white rounded-3xl shadow-lg p-8"
          onSubmit={handleSubmit}
        >
          <div className="mb-6">
            <label htmlFor="name" className="block text-lg font-semibold text-gray-700">Full Name</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-4 rounded-2xl border border-gray-300 mt-2 focus:ring-4 focus:ring-yellow-300 transition-all duration-300"
              placeholder="Enter your full name"
            />
          </div>

          <div className="mb-6">
            <label htmlFor="email" className="block text-lg font-semibold text-gray-700">Email Address</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-4 rounded-2xl border border-gray-300 mt-2 focus:ring-4 focus:ring-yellow-300 transition-all duration-300"
              placeholder="Enter your email"
            />
          </div>

          <div className="mb-8">
            <label htmlFor="password" className="block text-lg font-semibold text-gray-700">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-4 rounded-2xl border border-gray-300 mt-2 focus:ring-4 focus:ring-yellow-300 transition-all duration-300"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-yellow-500 to-red-600 text-white text-lg font-semibold hover:bg-gradient-to-l hover:from-yellow-600 hover:to-red-700 transition duration-300 transform hover:scale-105"
            disabled={loading}
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-sm">
            Already have an account?{" "}
            <a href="/teacher-login" className="text-yellow-400 hover:text-yellow-500 hover:underline">
              Login Here
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default TeacherRegister;
