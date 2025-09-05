import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState(""); // Store the selected role

  const handleRoleSelection = (selectedRole) => {
    setRole(selectedRole);
  };

  const handleRegister = () => {
    if (role === "") {
      alert("Please select a role (Student or Teacher).");
    } else {
      navigate(`/${role}-register-form`); // Navigate to the appropriate registration form
    }
  };

  return (
    <div className="flex h-screen w-full">
      {/* Left Image Section */}
      <div className="w-[45%] h-full">
        <img
          src="https://via.placeholder.com/500x500" // Replace with your desired image
          alt="Register"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Content Section */}
      <div className="w-[55%] bg-gradient-to-br from-blue-100 to-purple-100 flex flex-col items-center justify-center relative overflow-hidden text-gray-800 p-6">
        {/* Heading */}
        <h1 className="text-5xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500 mb-6">
          Create an Account
        </h1>

        {/* Role Selection */}
        <div className="flex gap-6 mb-10">
          <button
            onClick={() => handleRoleSelection("student")}
            className="bg-blue-600 text-white text-lg px-8 py-4 rounded-2xl font-semibold shadow-xl hover:bg-blue-700 transition-all duration-300"
          >
            Student
          </button>
          <button
            onClick={() => handleRoleSelection("teacher")}
            className="bg-green-600 text-white text-lg px-8 py-4 rounded-2xl font-semibold shadow-xl hover:bg-green-700 transition-all duration-300"
          >
            Teacher
          </button>
        </div>

        {/* Register Button */}
        <div className="flex justify-center">
          <button
            onClick={handleRegister}
            className="bg-purple-600 text-white text-xl px-10 py-5 rounded-2xl font-semibold shadow-xl hover:bg-purple-700 transition-all duration-300"
          >
            Proceed to Registration
          </button>
        </div>
      </div>
    </div>
  );
};

export default Register;
