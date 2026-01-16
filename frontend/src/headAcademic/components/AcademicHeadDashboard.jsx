import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";

import HeadNavbar from "./HeadNavbar";
import EventSummary from "./EventSummary";
import CoordinatorMessage from "./CoordinatorMessage";
import FinalPDFViewer from "./FinalPDFViewer";
import SignatureBox from "./SignatureBox";
import ApprovalActions from "./ApprovalActions";
import ConfirmModal from "./ConfirmModal";
import FinalReportPopup from "./FinalReportPopup";

function EventParticles() {
  return (
    <div className="fixed inset-0 z-[0] pointer-events-none overflow-hidden">
      {[...Array(70)].map((_, i) => {
        const size = Math.random() * 4 + 2;
        const color = ["rgba(0,255,255,1)", "rgba(0,160,255,1)"][Math.floor(Math.random() * 2)];

        const startX = Math.random() * 100;
        const startY = Math.random() * 100;
        const endX = startX + (Math.random() * 60 - 30);
        const endY = startY + (Math.random() * 60 - 30);

        return (
          <motion.div
            key={i}
            className="absolute rounded-full"
            initial={{ x: `${startX}vw`, y: `${startY}vh`, opacity: 0.8 }}
            animate={{ x: `${endX}vw`, y: `${endY}vh` }}
            transition={{
              duration: Math.random() * 20 + 15,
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

export default function AcademicHeadDashboard() {
  const { eventId: routeEventId } = useParams();
  const [eventId, setEventId] = useState(null);
  const [loading, setLoading] = useState(true);

  const [showConfirm, setShowConfirm] = useState(false);
  const [approvalType, setApprovalType] = useState(null);
  const [approved, setApproved] = useState(false);
  const [signatureImage, setSignatureImage] = useState(null);

  const [eventData, setEventData] = useState(null);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [finalPdfUrl, setFinalPdfUrl] = useState(null);
  const [shareUrl, setShareUrl] = useState("");
  const [showFinalPopup, setShowFinalPopup] = useState(false);

  useEffect(() => {
    async function init() {
      if (routeEventId) {
        setEventId(routeEventId);
        localStorage.setItem("currentEventId", routeEventId);
        return;
      }

      const saved = localStorage.getItem("currentEventId");
      if (saved) {
        const token = localStorage.getItem("directorToken");
        const res = await fetch(`http://localhost:5000/api/director/event/${saved}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (data.success && data.event) {
          setEventId(saved);
          return;
        } else {
          localStorage.removeItem("currentEventId");
        }
      }

      fetchLatestEvent();
    }

    init();
  }, [routeEventId]);

  async function fetchLatestEvent() {
    try {
      const token = localStorage.getItem("directorToken");
      const res = await fetch("http://localhost:5000/api/director/event/latest-event", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success && data.event) {
        setEventId(data.event._id);
        localStorage.setItem("currentEventId", data.event._id);
      }
    } catch (err) {
      console.log("LATEST EVENT FETCH ERROR →", err);
    }
  }

  useEffect(() => {
    if (!eventId) return;
    fetchEventData();
  }, [eventId]);

  async function fetchEventData() {
    try {
      const token = localStorage.getItem("directorToken");
      const res = await fetch(`http://localhost:5000/api/director/event/${eventId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setEventData(data.event);
        setPdfUrl(data.event.finalPdfUrl || null);
      }
    } catch (err) {
      console.log("EVENT LOAD ERROR →", err);
    }
    setLoading(false); 
  }

 
  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-[#020617]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse" />
          <p className="text-gray-400 tracking-wide">Loading dashboard…</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="min-h-screen bg-[#020617] text-white p-6 pb-20 relative overflow-hidden"
    >
      <EventParticles />
      <HeadNavbar />

      <div className="text-center mt-10 mb-12 relative z-10">
        <h1 className="text-4xl font-bold text-cyan-300 tracking-wide">
          Final Attendance Approval
        </h1>
        <p className="text-gray-400 mt-1 text-sm">
          Review, sign, and finalize the event attendance report
        </p>
      </div>

      <div
        className="max-w-7xl mx-auto p-10 rounded-3xl bg-[#071524]/50 backdrop-blur-xl
        shadow-[0_0_70px_rgba(0,210,255,0.25)] relative z-10"
        style={{
          border: "2px solid transparent",
          backgroundImage:
            "linear-gradient(#071524,#071524), linear-gradient(90deg,#ff3ecb,#7b5cff,#00eaff)",
          backgroundOrigin: "border-box",
          backgroundClip: "padding-box, border-box",
        }}
      >
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-12 md:col-span-4 space-y-8">
            <EventSummary eventData={eventData} />
            <CoordinatorMessage message={eventData?.coordinatorMessage} />
          </div>

          <div className="col-span-12 md:col-span-5">
            <FinalPDFViewer pdfUrl={pdfUrl} />
          </div>

          <div className="col-span-12 md:col-span-3 space-y-8">
            <SignatureBox signatureImage={signatureImage} setSignatureImage={setSignatureImage} />
            <ApprovalActions setShowConfirm={setShowConfirm} setApprovalType={setApprovalType} />
          </div>
        </div>
      </div>

      {showConfirm && (
        <ConfirmModal
          approvalType={approvalType}
          setShowConfirm={setShowConfirm}
          signatureImage={signatureImage}
          setApproved={setApproved}
          setPdfUrl={setPdfUrl}
          setFinalPdfUrl={setFinalPdfUrl}
          setShareUrl={setShareUrl}
          setShowFinalPopup={setShowFinalPopup}
          eventId={eventId}
        />
      )}

      {showFinalPopup && (
        <FinalReportPopup pdfUrl={finalPdfUrl} shareUrl={shareUrl} onClose={() => setShowFinalPopup(false)} />
      )}
    </motion.div>
  );
}





