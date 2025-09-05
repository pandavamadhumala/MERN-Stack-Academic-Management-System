import React from "react";
import { useNavigate } from "react-router-dom";
import teacherImg from "../assets/teacher.jpeg"; // Add a teacher-themed image

const TeacherAuth = () => {
  const navigate = useNavigate();

  return (
    <div className="flex h-screen w-full">
      {/* Left Image Section */}
      <div className="w-[45%] h-full">
        <img
          src={teacherImg}
          alt="Teacher View"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Section */}
      <div className="w-[55%] bg-gradient-to-br from-yellow-100 via-red-100 to-orange-100 flex flex-col items-center justify-center relative overflow-hidden text-gray-800 p-6">
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-24 h-24 bg-red-200 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-orange-200 rounded-full opacity-20 animate-ping"></div>

        {/* Teacher Portal Heading */}
        <h1 className="text-5xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-red-500 mb-6">
          Welcome Teacher
        </h1>

        {/* Motivational Quote */}
        <h2 className="text-3xl font-semibold italic text-center mb-8 z-10 text-red-700">
          "A good teacher can inspire hope, ignite the imagination, and instill a love of learning." – Brad Henry
        </h2>

        {/* Buttons */}
        <div className="flex gap-10 z-10 mb-10">
          <button
            onClick={() => navigate("/teacher-register")}
            className="bg-red-600 text-white text-xl px-10 py-5 rounded-2xl font-semibold shadow-xl hover:bg-red-700 transition-all duration-300"
          >
            Register
          </button>
          <button
            onClick={() => navigate("/teacher-login")}
            className="bg-yellow-600 text-white text-xl px-10 py-5 rounded-2xl font-semibold shadow-xl hover:bg-yellow-700 transition-all duration-300"
          >
            Login
          </button>
        </div>

        {/* Features */}
        <div className="flex gap-12 text-center z-10">
          <div>
            <h3 className="text-xl font-bold">📝 Assignments</h3>
            <p className="text-sm">Manage and grade assignments</p>
          </div>
          <div>
            <h3 className="text-xl font-bold">📅 Class Schedule</h3>
            <p className="text-sm">Create and manage class sessions</p>
          </div>
          <div>
            <h3 className="text-xl font-bold">📚 Teaching Resources</h3>
            <p className="text-sm">Upload and manage teaching materials</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherAuth;
