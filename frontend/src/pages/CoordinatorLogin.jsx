import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

import openEye from "../assets/open-eye.png";
import closeEye from "../assets/close-eye.png";
import backBtn from "../assets/back-button.png";


function LoginParticles() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {[...Array(70)].map((_, i) => {
        const size = Math.random() * 4 + 2;
        const color = ["rgba(0,255,255,1)", "rgba(0,160,255,1)"][
          Math.floor(Math.random() * 2)
        ];

        return (
          <motion.div
            key={i}
            className="absolute rounded-full"
            initial={{
              x: `${Math.random() * 100}vw`,
              y: `${Math.random() * 100}vh`,
            }}
            animate={{
              x: `${Math.random() * 100}vw`,
              y: `${Math.random() * 100}vh`,
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "linear",
            }}
            style={{
              width: size,
              height: size,
              backgroundColor: color,
              filter: "blur(1px)",
              boxShadow: `0 0 10px ${color}`,
            }}
          />
        );
      })}
    </div>
  );
}

export default function CoordinatorLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async () => {
    if (!form.email || !form.password) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/coordinator/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.message || "Login failed");
        return;
      }

      localStorage.setItem("token", data.token);
      alert("Login Successful!");
      navigate("/dashboard/university/coordinator/dashboard");
    } catch (err) {
      alert("Server Error");
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] relative overflow-hidden flex items-center justify-center px-4">

      
      <LoginParticles />

      
      <motion.img
        src={backBtn}
        onClick={() => window.history.back()}
        whileHover={{ scale: 1.1 }}
        className="absolute top-6 left-6 z-50 w-12 h-12 cursor-pointer rounded-full 
        shadow-[0_0_20px_rgba(0,255,255,0.6)] hover:shadow-[0_0_35px_rgba(0,255,255,1)]
        transition-all duration-300 p-2 bg-[#0a0f1f]/60 backdrop-blur-md"
      />

      
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 w-full max-w-md bg-[#0a0f1f]/90 backdrop-blur-xl p-10 rounded-3xl 
        border border-white/10 shadow-[0_0_40px_rgba(0,180,255,0.4)]"
      >
        <h2 className="text-3xl font-bold text-cyan-300 text-center">
          Coordinator Login Panel
        </h2>

        <p className="text-gray-400 text-center text-sm mt-2 mb-8">
          Access your event dashboard
        </p>

        <div className="space-y-5">
          
          <div>
            <label className="text-gray-300 text-sm">Email Address</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full mt-1 p-3 bg-[#0a0f1f] border border-cyan-500/30 rounded-xl 
              text-white focus:outline-none focus:border-cyan-400"
              placeholder="Email Address"
            />
          </div>

          
          <div>
            <label className="text-gray-300 text-sm">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                className="w-full mt-1 p-3 bg-[#0a0f1f] border border-cyan-500/30 rounded-xl 
                text-white focus:outline-none focus:border-cyan-400"
                placeholder="Password"
              />
              <img
                src={showPassword ? openEye : closeEye}
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-3 w-6 h-6 cursor-pointer select-none"
              />
            </div>
          </div>

          
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 bg-cyan-600/30 text-cyan-300 text-xs rounded-lg border border-cyan-500/40">
              Role: Coordinator
            </span>
            <span className="text-gray-400 text-xs cursor-pointer hover:text-cyan-300 transition">
              Forgot Password?
            </span>
          </div>

          
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={handleLogin}
            className="w-full py-3 mt-2 rounded-xl font-semibold text-white 
            bg-gradient-to-r from-cyan-400 via-cyan-500 to-blue-600 
            shadow-[0_0_25px_rgba(0,200,255,0.7)] hover:shadow-[0_0_35px_rgba(0,200,255,1)]
            transition-all duration-300"
          >
            Login
          </motion.button>
        </div>

       
        <div className="text-center mt-8 text-gray-400 text-sm">
          New Coordinator?{" "}
          <Link
            to="/dashboard/university/coordinator/signup"
            className="text-cyan-400 hover:text-cyan-300 font-semibold transition-all"
          >
            Create Account
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
