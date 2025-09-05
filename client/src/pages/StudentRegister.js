import React from "react";
import studentRegisterImage from "../assets/StudentRegister.jpg"; // Import the image from the assets folder

const StudentRegister = () => {
  return (
    <div className="flex h-screen w-full">
      {/* Left Side Image */}
      <div className="w-[45%] h-full relative">
        <img
          src={studentRegisterImage}
          alt="Student Register"
          className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500 ease-in-out"
        />
        <div className="absolute top-0 left-0 w-full h-full bg-black opacity-30"></div> {/* Light overlay for contrast */}
      </div>

      {/* Right Side Registration Form */}
      <div className="w-[55%] bg-gradient-to-br from-blue-50 to-green-100 flex flex-col items-center justify-center text-gray-800 p-6 relative z-10">
        <h1 className="text-5xl font-extrabold text-center mb-8 text-gray-800 animate__animated animate__fadeIn">
          Student Registration
        </h1>

        {/* Registration Form */}
        <form className="w-full max-w-md space-y-6 bg-white rounded-3xl shadow-lg p-8">
          <div className="mb-6">
            <label htmlFor="name" className="block text-lg font-semibold text-gray-700">Full Name</label>
            <input
              type="text"
              id="name"
              className="w-full p-4 rounded-2xl border border-gray-300 mt-2 focus:ring-4 focus:ring-blue-300 transition-all duration-300"
              placeholder="Enter your full name"
            />
          </div>

          <div className="mb-6">
            <label htmlFor="email" className="block text-lg font-semibold text-gray-700">Email Address</label>
            <input
              type="email"
              id="email"
              className="w-full p-4 rounded-2xl border border-gray-300 mt-2 focus:ring-4 focus:ring-blue-300 transition-all duration-300"
              placeholder="Enter your email"
            />
          </div>

          <div className="mb-8">
            <label htmlFor="password" className="block text-lg font-semibold text-gray-700">Password</label>
            <input
              type="password"
              id="password"
              className="w-full p-4 rounded-2xl border border-gray-300 mt-2 focus:ring-4 focus:ring-blue-300 transition-all duration-300"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-lg font-semibold hover:bg-gradient-to-l hover:from-blue-600 hover:to-indigo-700 transition duration-300 transform hover:scale-105"
          >
            Register
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-sm">
            Already have an account?{" "}
            <a href="/student-login" className="text-blue-400 hover:text-blue-500 hover:underline">
              Login Here
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudentRegister;
