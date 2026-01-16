import React, { useEffect, useRef, useState } from "react";
import {
  Search,
  MoreVertical,
  LayoutDashboard,
  Clock,
  CheckCircle,
  Calendar,
  FileText,
  Settings,
  LogOut,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import backBtn from "../../assets/back-button.png";
import adminLogo from "../../assets/adminLogo.png";

export default function CoordinatorNavbar({ onSelect }) {
  const [openMenu, setOpenMenu] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  const [coordinator, setCoordinator] = useState({
    fullName: "",
    department: "",
    photo: "",
  });

  useEffect(() => {
    const stored = localStorage.getItem("coordinator");
    if (stored) {
      setCoordinator(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    function close(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpenMenu(false);
      }
    }
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("coordinator");
    window.location.href = "/dashboard/university/coordinator/login";
  };

  return (
    <>
      
      <motion.img
        src={backBtn}
        onClick={() => navigate(-1)}
        whileHover={{ scale: 1.1 }}
        className="fixed top-5 left-4 w-12 h-12 z-[60] cursor-pointer 
        p-2 rounded-full bg-[#0a0f1f]/70 backdrop-blur-md 
        shadow-[0_0_14px_rgba(0,255,255,0.7)]"
      />

      
      <div className="fixed top-0 left-0 w-full bg-[#0a0f1f]/80 backdrop-blur-md z-50">
        
        <motion.div
          className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ boxShadow: "0 0 20px rgba(0,255,255,0.8)" }}
        />

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between relative">

          
          <div className="flex items-center gap-3">
            <img
              src={coordinator.photo || "https://i.pravatar.cc/100?img=48"}
              className="w-12 h-12 rounded-full border border-cyan-400/40"
            />
            <div>
              <h3 className="text-white font-semibold">
                {coordinator.fullName || "Coordinator"}
              </h3>
              <p className="text-gray-400 text-xs">
                {coordinator.department || "Department"}
              </p>
            </div>
          </div>

          
          <div className="hidden md:flex items-center bg-[#041622] px-4 py-2 rounded-xl border border-cyan-500/30 w-96">
            <Search size={18} className="text-gray-400 mr-3" />
            <input
              type="text"
              placeholder="Search…"
              className="bg-transparent w-full text-white outline-none placeholder-gray-500"
            />
          </div>

         
<div ref={menuRef} className="relative">

  <div
    onClick={() => setOpenMenu((v) => !v)}
    className="p-3 rounded-full cursor-pointer border border-cyan-500/30 hover:bg-cyan-500/10 transition-all"
  >
    <MoreVertical size={20} className="text-cyan-300" />
  </div>

  <AnimatePresence>
    {openMenu && (
      <motion.div
        initial={{ opacity: 0, y: -10, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 0.96 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="absolute right-0 mt-3 w-72 rounded-2xl
        bg-gradient-to-br from-[#051a2e] via-[#06283f] to-[#04121f]
        border border-cyan-400/40
        shadow-[0_0_35px_rgba(0,200,255,0.35)]
        backdrop-blur-xl overflow-hidden z-50"
      >

                  
                  <div className="flex items-center gap-3 px-4 py-3 border-b border-cyan-400/20
                    bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-cyan-500/10">
                    <img
                      src={adminLogo}
                      className="w-12 h-12 object-contain drop-shadow-[0_0_18px_rgba(0,255,255,0.9)]"
                    />
                    <div>
                      <p className="text-cyan-300 font-semibold text-sm">
                        Admin Panel
                      </p>
                      <p className="text-gray-400 text-xs">
                        Coordinator Controls
                      </p>
                    </div>
                  </div>

                  <NavItem icon={<LayoutDashboard size={18} />} text="Dashboard" onClick={() => { onSelect("dashboard"); setOpenMenu(false); }} />
                  <NavItem icon={<Clock size={18} />} text="Pending Requests" onClick={() => { onSelect("pending"); setOpenMenu(false); }} />
                  <NavItem icon={<CheckCircle size={18} />} text="Approved List" onClick={() => { onSelect("approved"); setOpenMenu(false); }} />
                  <NavItem icon={<Calendar size={18} />} text="Events" onClick={() => { onSelect("events"); setOpenMenu(false); }} />
                  <NavItem icon={<FileText size={18} />} text="Final PDF" onClick={() => { onSelect("pdf"); setOpenMenu(false); }} />
                  <NavItem icon={<Settings size={18} />} text="Settings" onClick={() => { onSelect("settings"); setOpenMenu(false); }} />
                  <NavItem
  icon={<LogOut size={18} />}
  text="Logout"
  onClick={() => {
    setOpenMenu(false);
    logout();
  }}
/>

                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </>
  );
}

function NavItem({ icon, text, onClick }) {
  return (
    <div
      onClick={onClick}
      className="flex items-center gap-3 px-4 py-3 cursor-pointer text-gray-300
      hover:text-cyan-300 hover:bg-cyan-500/20
      hover:shadow-[inset_0_0_12px_rgba(0,255,255,0.25)]
      border-b border-cyan-500/10 transition-all duration-200 last:border-none"
    >
      <span className="text-cyan-300">{icon}</span>
      <span>{text}</span>
    </div>
  );
}


