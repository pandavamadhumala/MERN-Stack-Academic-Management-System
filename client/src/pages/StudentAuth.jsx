import React from "react";
import { useNavigate } from "react-router-dom";
import studentImage from "../assets/student.jpg"; // Make sure to place an image here

const Student = () => {
  const navigate = useNavigate();

  return (
    <div className="flex h-screen w-full">
      {/* Left Image */}
      <div className="w-[45%] h-full">
        <img
          src={studentImage}
          alt="Student View"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Section */}
      <div className="w-[55%] bg-gradient-to-br from-blue-100 via-green-100 to-purple-100 flex flex-col items-center justify-center relative overflow-hidden text-gray-800 p-6">
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-24 h-24 bg-green-200 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-purple-200 rounded-full opacity-20 animate-ping"></div>

        {/* Student Heading */}
        <h1 className="text-5xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500 mb-6">
          Welcome Student
        </h1>

        {/* Motivational Quote */}
        <h2 className="text-3xl font-semibold italic text-center mb-8 z-10 text-blue-700">
          "The beautiful thing about learning is that no one can take it away from you." – B.B. King
        </h2>

        {/* Buttons */}
        <div className="flex gap-10 z-10 mb-10">
          <button
            onClick={() => navigate("/student-register")}
            className="bg-blue-600 text-white text-xl px-10 py-5 rounded-2xl font-semibold shadow-xl hover:bg-blue-700 transition-all duration-300"
          >
            Register
          </button>
          <button
            onClick={() => navigate("/student-login")}
            className="bg-green-600 text-white text-xl px-10 py-5 rounded-2xl font-semibold shadow-xl hover:bg-green-700 transition-all duration-300"
          >
            Login
          </button>
        </div>

        {/* Features */}
        <div className="flex gap-12 text-center z-10">
          <div>
            <h3 className="text-xl font-bold">📝 Assignments</h3>
            <p className="text-sm">Submit & track with ease</p>
          </div>
          <div>
            <h3 className="text-xl font-bold">📅 Class Schedule</h3>
            <p className="text-sm">Stay updated on sessions</p>
          </div>
          <div>
            <h3 className="text-xl font-bold">📚 Learning Resources</h3>
            <p className="text-sm">Explore helpful material</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Student;
