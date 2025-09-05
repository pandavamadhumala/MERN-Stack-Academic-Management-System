import React from "react";
import studentLoginImage from "../assets/StudentLogin.png"; // Replace with your actual image path

const StudentLogin = () => {
  return (
    <div className="flex h-screen w-full">
      {/* Left Image Section */}
      <div className="w-[50%] h-full relative">
        <img
          src={studentLoginImage} // Make sure to replace this path with your actual image path
          alt="Student Login"
          className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500 ease-in-out"
        />
        <div className="absolute top-0 left-0 w-full h-full bg-black opacity-20"></div> {/* Light Overlay for Contrast */}
      </div>

      {/* Right Login Form Section */}
      <div className="w-[50%] bg-gradient-to-r from-gray-50 to-gray-100 flex flex-col items-center justify-center text-gray-800 p-10 relative z-10">
        <h1 className="text-5xl font-bold mb-6 text-center animate__animated animate__fadeIn">
          Student Login
        </h1>

        {/* Login Form */}
        <form className="w-full max-w-lg space-y-8 p-6 bg-white rounded-3xl shadow-xl opacity-95">
          <div className="mb-6">
            <label htmlFor="email" className="block text-lg font-medium text-gray-800">Email Address</label>
            <input
              type="email"
              id="email"
              className="w-full p-4 rounded-2xl border border-gray-300 mt-2 focus:ring-4 focus:ring-gray-300 transition-all duration-300"
              placeholder="Enter your email"
            />
          </div>

          <div className="mb-6">
            <label htmlFor="password" className="block text-lg font-medium text-gray-800">Password</label>
            <input
              type="password"
              id="password"
              className="w-full p-4 rounded-2xl border border-gray-300 mt-2 focus:ring-4 focus:ring-gray-300 transition-all duration-300"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white text-lg font-semibold hover:bg-gradient-to-l hover:from-blue-700 hover:to-blue-800 transition duration-300 transform hover:scale-105"
          >
            Login
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-sm">
            Don't have an account?{" "}
            <a href="/studen-register" className="text-blue-300 hover:text-blue-400 hover:underline">
              Register Here
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudentLogin;
