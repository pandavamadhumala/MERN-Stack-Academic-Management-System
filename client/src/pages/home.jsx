import React from "react";
import { useNavigate } from "react-router-dom";
import homepageImage from "../assets/homepage.avif";
import { motion } from "framer-motion";

const Homepage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex h-screen w-full font-sans">
      {/* Left side with image */}
      <div className="w-[45%] h-full">
        <img
          src={homepageImage}
          alt="Virtual Classroom"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right side */}
      <div className="w-[55%] relative flex flex-col justify-center items-center bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 text-gray-800 overflow-hidden px-10">

        {/* Background floating animations */}
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ repeat: Infinity, duration: 6 }}
          className="absolute top-10 left-10 w-20 h-20 bg-pink-300 opacity-30 rounded-full z-0"
        />
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 8 }}
          className="absolute bottom-10 right-10 w-28 h-28 bg-blue-300 opacity-20 rounded-full z-0"
        />

        {/* Hero Text */}
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl font-extrabold mb-4 text-center z-10 drop-shadow-sm"
        >
          Welcome to Virtual Classroom
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-2xl mb-10 font-medium text-center z-10"
        >
          Empowering education through innovation and technology.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="flex gap-10 mb-10 z-10"
        >
          <button
            onClick={() => navigate("/student-auth")}
            className="bg-blue-500 text-white text-xl px-8 py-5 rounded-2xl font-semibold shadow-xl hover:scale-105 transition-all duration-300"
          >
            🎓 I am a Student
          </button>
          <button
            onClick={() => navigate("/teacher-auth")}
            className="bg-purple-500 text-white text-xl px-8 py-5 rounded-2xl font-semibold shadow-xl hover:scale-105 transition-all duration-300"
          >
            🧑‍🏫 I am a Teacher
          </button>
        </motion.div>

        {/* Features section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="grid grid-cols-3 gap-6 text-center z-10"
        >
          <div className="bg-white bg-opacity-60 p-4 rounded-xl shadow-md hover:shadow-lg transition">
            <h2 className="text-xl font-bold mb-2">📚 Live Classes</h2>
            <p className="text-sm">Interactive and real-time sessions with top educators.</p>
          </div>
          <div className="bg-white bg-opacity-60 p-4 rounded-xl shadow-md hover:shadow-lg transition">
            <h2 className="text-xl font-bold mb-2">📝 Assignments</h2>
            <p className="text-sm">Track progress, submit work, and improve your skills.</p>
          </div>
          <div className="bg-white bg-opacity-60 p-4 rounded-xl shadow-md hover:shadow-lg transition">
            <h2 className="text-xl font-bold mb-2">🔒 Secure Login</h2>
            <p className="text-sm">Robust authentication ensures your data stays safe.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Homepage;
