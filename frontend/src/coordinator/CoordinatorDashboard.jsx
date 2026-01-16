import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import CoordinatorNavbar from "./components/CoordinatorNavbar";
import PendingRequests from "./components/PendingRequests";
import ApprovedList from "./components/ApprovedList";
import Events from "./components/Events";
import PdfGenerator from "./components/PdfGenerator";


function DashboardParticles() {
  return (
    <div className="fixed inset-0 z-[0] pointer-events-none overflow-hidden">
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
              boxShadow: `0 0 8px ${color}`,
            }}
          />
        );
      })}
    </div>
  );
}

export default function CoordinatorDashboard() {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [eventId, setEventId] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const token = localStorage.getItem("token");

  const [pending, setPending] = useState([]);
  const [approved, setApproved] = useState([]);

  const loadPending = async () => {
    const res = await fetch(
      "http://localhost:5000/api/coordinator/review/pending",
      { headers: { Authorization: `Bearer ${token}` } }
    );
    const data = await res.json();
    setPending(data.pending || []);
  };

  const loadApproved = async () => {
    const res = await fetch(
      "http://localhost:5000/api/coordinator/review/verified",
      { headers: { Authorization: `Bearer ${token}` } }
    );
    const data = await res.json();
    setApproved(data.verified || []);
  };

  useEffect(() => {
    loadPending();
    loadApproved();
  }, []);

  useEffect(() => {
    fetch("http://localhost:5000/api/coordinator/event/latest")
      .then((res) => res.json())
      .then((data) => data.success && setEventId(data.event._id));
  }, []);

  const isApprovedPanelOpen = activeSection === "approved";

  return (
    <div className="min-h-screen relative overflow-hidden bg-black text-white">
      <DashboardParticles />

      <CoordinatorNavbar
        onSelect={setActiveSection}
        onMenuToggle={setIsMenuOpen}
      />

      
      <motion.div
        animate={{
          x: isApprovedPanelOpen ? -160 : 0,
          y: isMenuOpen ? 20 : 0,
          scale: isMenuOpen ? 0.97 : 1,
          filter: isMenuOpen ? "blur(2px)" : "blur(0px)",
        }}
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
        className="pt-32 max-w-7xl mx-auto px-6 pb-24 relative z-10"
      >
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 mb-10">
          <StatBox label="Pending" value={pending.length} />
          <StatBox label="Approved" value={approved.length} />
          <StatBox label="Suspicious" value={0} />
          <StatBox label="Verified" value={0} />
          <StatBox label="Location Fail" value={0} />
          <StatBox label="Hours" value="8h" />
        </div>

        
        <AnimatePresence mode="wait">
          {activeSection === "dashboard" && (
            <Section key="dash">
              <Events />
            </Section>
          )}

          {activeSection === "pending" && (
            <Section key="pending">
              <PendingRequests
                data={pending}
                refresh={() => {
                  loadPending();
                  loadApproved();
                }}
              />
            </Section>
          )}

          {activeSection === "events" && (
            <Section key="events">
              <Events />
            </Section>
          )}

          {activeSection === "pdf" && (
            <Section key="pdf">
              <PdfGenerator approved={approved} eventId={eventId} />
            </Section>
          )}
        </AnimatePresence>
      </motion.div>

      
      <AnimatePresence>
        {isApprovedPanelOpen && (
          <motion.div
            key="approved-panel"
            initial={{ x: 420, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 420, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="fixed top-28 right-0 w-[380px] h-[80vh]
            bg-[#041622]/95 backdrop-blur-xl
            border-l border-cyan-500/30
            shadow-[0_0_25px_rgba(0,200,255,0.4)]
            rounded-l-3xl p-4 z-30"
          >
            <ApprovedList
              approved={approved}
              eventId={eventId}
              onClose={() => setActiveSection("dashboard")}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


function Section({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -30, scale: 0.96 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="p-[2px] rounded-3xl bg-gradient-to-r from-cyan-500 via-blue-600 to-cyan-500 shadow-[0_0_18px_rgba(0,200,255,0.4)]"
    >
      <div className="bg-[#041622]/95 rounded-3xl p-6 backdrop-blur-xl">
        {children}
      </div>
    </motion.div>
  );
}


function StatBox({ label, value }) {
  return (
    <div className="p-[2px] rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-cyan-500 shadow-[0_0_12px_rgba(0,200,255,0.35)]">
      <div className="bg-[#041622]/90 rounded-2xl p-4 text-center backdrop-blur-xl">
        <p className="text-cyan-300 text-sm">{label}</p>
        <h2 className="text-2xl font-bold text-white">{value}</h2>
      </div>
    </div>
  );
}