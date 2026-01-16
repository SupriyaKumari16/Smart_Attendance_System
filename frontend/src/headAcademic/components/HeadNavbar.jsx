import React, { useEffect, useState } from "react";
import { Bell, Settings, LogOut, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import backBtn from "../../assets/back-button.png";

export default function HeadNavbar() {
  const [director, setDirector] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDirectorDetails();
  }, []);

  async function fetchDirectorDetails() {
    try {
      const token = localStorage.getItem("directorToken");
      if (!token) return;

      const res = await fetch("http://localhost:5000/api/director/me", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      if (data.success) {
        setDirector(data.director);
      }
    } catch (err) {
      console.log("DIRECTOR FETCH ERROR →", err);
    }
  }

  
  const handleLogout = () => {
    localStorage.removeItem("directorToken");
    window.location.href = "/dashboard/university/academic-head/login";
  };

  return (
    <div
      className="w-full flex items-center justify-between px-6 py-4
      bg-[#071426]/50 backdrop-blur-xl border-b border-cyan-500/20
      shadow-[0_0_25px_rgba(0,255,255,0.2)] rounded-xl mb-6"
    >
      
      <div className="flex items-center gap-4">
        
        <img
          src={backBtn}
          onClick={() => navigate(-1)}
          className="
            w-10 h-10 cursor-pointer rounded-full p-2
            bg-[#020617]/70
            shadow-[0_0_20px_rgba(0,255,255,0.8)]
            hover:shadow-[0_0_35px_rgba(0,255,255,1)]
            hover:scale-110 transition
          "
        />

        <h1 className="text-2xl font-bold text-cyan-300">
          Academic Head Dashboard
        </h1>
      </div>

      
      <div className="flex items-center gap-6">
        
        <div className="text-right">
          <p className="font-semibold text-cyan-200">
            {director?.fullName || "Loading..."}
          </p>
          <p className="text-xs text-gray-400">
            {director?.role || "Academic Head"}
          </p>
        </div>

        
        <div className="p-2 rounded-full bg-[#0a162e] border border-cyan-500/40">
          <User className="w-6 h-6 text-cyan-300" />
        </div>

        
        <Bell className="w-6 h-6 text-cyan-300 cursor-pointer hover:text-white" />

        
        <Settings className="w-6 h-6 text-cyan-300 cursor-pointer hover:text-white" />

        
        <LogOut
          onClick={handleLogout}
          className="w-6 h-6 text-red-400 cursor-pointer hover:text-red-300"
        />
      </div>
    </div>
  );
}

