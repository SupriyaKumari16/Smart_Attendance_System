import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

import backBtn from "../assets/back-button.png";
import openEye from "../assets/open-eye.png";
import closeEye from "../assets/close-eye.png";


function SignupParticles() {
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

export default function CoordinatorSignup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    department: "",
    employeeId: "",
    password: "",
    confirmPassword: "",
    idProof: null,
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleFile = (e) =>
    setForm({ ...form, idProof: e.target.files[0] });

  const handleSubmit = async () => {
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (!form.idProof) {
      alert("Please upload ID Proof");
      return;
    }

    const fd = new FormData();
    fd.append("fullName", form.fullName);
    fd.append("email", form.email);
    fd.append("department", form.department);
    fd.append("employeeId", form.employeeId);
    fd.append("password", form.password);
    fd.append("idProof", form.idProof);

    try {
      const res = await fetch(
        "http://localhost:5000/api/coordinator/auth/register",
        { method: "POST", body: fd }
      );

      const data = await res.json();
      if (!res.ok) {
        alert(data.message || "Signup Failed");
        return;
      }

      alert("Coordinator Account Created Successfully!");
      navigate("/dashboard/university/coordinator/login");
    } catch (err) {
      alert("Server Error");
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] relative overflow-hidden flex items-center justify-center px-4">

      
      <SignupParticles />

      
      <motion.img
        src={backBtn}
        onClick={() => window.history.back()}
        whileHover={{ scale: 1.1 }}
        className="absolute top-6 left-6 z-50 w-12 h-12 cursor-pointer rounded-full p-2 
        bg-[#0a0f1f]/60 backdrop-blur-md shadow-[0_0_20px_rgba(0,255,255,0.6)] 
        hover:shadow-[0_0_35px_rgba(0,255,255,1)] transition-all duration-300"
      />

      
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 w-full max-w-lg bg-[#0a0f1f]/90 backdrop-blur-xl p-10 
        rounded-3xl border border-white/10 shadow-[0_0_40px_rgba(0,180,255,0.4)]"
      >
        <h2 className="text-3xl font-bold text-cyan-300 text-center">
          Coordinator Registration
        </h2>

        <div className="space-y-5 mt-10">
          <input name="fullName" value={form.fullName} onChange={handleChange}
            placeholder="Full Name"
            className="w-full p-3 bg-[#0a0f1f] border border-cyan-500/30 rounded-xl text-white focus:border-cyan-400 outline-none" />

          <input name="email" value={form.email} onChange={handleChange}
            placeholder="Email Address"
            className="w-full p-3 bg-[#0a0f1f] border border-cyan-500/30 rounded-xl text-white focus:border-cyan-400 outline-none" />

          <input name="department" value={form.department} onChange={handleChange}
            placeholder="Department"
            className="w-full p-3 bg-[#0a0f1f] border border-cyan-500/30 rounded-xl text-white focus:border-cyan-400 outline-none" />

          <input name="employeeId" value={form.employeeId} onChange={handleChange}
            placeholder="Employee ID"
            className="w-full p-3 bg-[#0a0f1f] border border-cyan-500/30 rounded-xl text-white focus:border-cyan-400 outline-none" />

          
          <div className="grid grid-cols-2 gap-3">
            <div onClick={() => fileInputRef.current.click()}
              className="border border-cyan-500/40 rounded-xl bg-[#0a0f1f] p-5 flex flex-col items-center justify-center text-cyan-300 cursor-pointer hover:bg-cyan-500/10 transition">
              ⬆ Upload ID Proof
            </div>
            <input type="file" ref={fileInputRef} onChange={handleFile} className="hidden" />
            <div className="border border-cyan-500/30 rounded-xl bg-[#0a0f1f] text-gray-400 p-3">
              {form.idProof ? form.idProof.name : "Choose file"}
            </div>
          </div>

          
          <div className="relative">
            <input type={showPassword ? "text" : "password"} name="password"
              value={form.password} onChange={handleChange}
              placeholder="Password"
              className="w-full p-3 bg-[#0a0f1f] border border-cyan-500/30 rounded-xl text-white" />
            <img src={showPassword ? openEye : closeEye}
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-3 w-6 h-6 cursor-pointer" />
          </div>

          
          <div className="relative">
            <input type={showConfirmPassword ? "text" : "password"} name="confirmPassword"
              value={form.confirmPassword} onChange={handleChange}
              placeholder="Confirm Password"
              className="w-full p-3 bg-[#0a0f1f] border border-cyan-500/30 rounded-xl text-white" />
            <img src={showConfirmPassword ? openEye : closeEye}
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-4 top-3 w-6 h-6 cursor-pointer" />
          </div>

          <motion.button whileHover={{ scale: 1.05 }} onClick={handleSubmit}
            className="w-full py-3 rounded-xl text-white font-semibold bg-gradient-to-r 
            from-cyan-400 via-cyan-500 to-blue-600 shadow-[0_0_25px_rgba(0,200,255,0.7)]">
            Create Coordinator Account
          </motion.button>
        </div>

        <p className="text-center text-gray-400 text-sm mt-6">
          Already have an account?{" "}
          <Link to="/dashboard/university/coordinator/login" className="text-cyan-300">
            Login
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
