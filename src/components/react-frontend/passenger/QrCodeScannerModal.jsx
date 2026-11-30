"use client";

import React, { useState, useRef, useEffect } from "react";
import { SAMPLE_MEAL_PACKAGES } from "@/lib/data/mockData";
import {
  QrCode,
  Camera,
  Check,
  ShieldCheck,
  Utensils,
  X,
  AlertCircle,
  Video,
  VideoOff,
  Sparkles,
} from "lucide-react";

export const QrCodeScannerModal = ({
  isOpen,
  onClose,
  onSelectPackage,
}) => {
  const [activeTab, setActiveTab] = useState("camera"); // default to live camera for real feel
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const [scanning, setScanning] = useState(false);
  const [detectedPackage, setDetectedPackage] = useState(null);

  const videoRef = useRef(null);
  const streamRef = useRef(null);

  // Turn on camera when modal opens or user selects camera tab
  useEffect(() => {
    if (isOpen && activeTab === "camera") {
      startCamera();
    } else {
      stopCamera();
    }

    return () => {
      stopCamera();
    };
  }, [isOpen, activeTab]);

  const startCamera = async () => {
    setCameraError("");
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("Camera not supported on this browser or device.");
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment", width: { ideal: 640 }, height: { ideal: 480 } },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setCameraActive(true);
    } catch (err) {
      console.warn("Real camera access error/denied:", err.message);
      setCameraActive(false);
      setCameraError(
        "Live camera feed was not permitted or not connected. You can test instant scanning below or choose verified train packages."
      );
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  const handleSimulateScan = (pkg) => {
    setScanning(true);
    setDetectedPackage(null);

    // Simulated scan latency
    setTimeout(() => {
      setScanning(false);
      setDetectedPackage(pkg);
    }, 900);
  };

  const handleConfirmSelection = (pkg) => {
    stopCamera();
    onSelectPackage(pkg);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200 flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-5 py-3.5 bg-[#0f284e] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-amber-500/20 rounded-xl border border-amber-400/30">
              <QrCode className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h3 className="text-sm font-bold flex items-center gap-2">
                <span>Authorized IRCTC Packaging QR Scanner</span>
                <span className="px-1.5 py-0.2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[9px] rounded font-mono">
                  LIVE SENSOR
                </span>
              </h3>
              <p className="text-[11px] text-slate-300">
                Point your camera at the meal box foil sticker or select a verified train tray
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              stopCamera();
              onClose();
            }}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-slate-200 bg-slate-50 text-xs">
          <button
            onClick={() => {
              setActiveTab("camera");
              setDetectedPackage(null);
            }}
            className={`flex-1 py-3 font-bold text-center border-b-2 transition flex items-center justify-center gap-2 ${
              activeTab === "camera"
                ? "border-orange-600 text-orange-600 bg-white"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <Camera className="w-4 h-4" /> Live Camera Scanner
          </button>
          <button
            onClick={() => {
              stopCamera();
              setActiveTab("preset");
              setDetectedPackage(null);
            }}
            className={`flex-1 py-3 font-bold text-center border-b-2 transition flex items-center justify-center gap-2 ${
              activeTab === "preset"
                ? "border-orange-600 text-orange-600 bg-white"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <Utensils className="w-4 h-4" /> Select Verified Train Meal Box
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4">
          {/* TAB 1: Real Camera Feed / Simulation Viewfinder */}
          {activeTab === "camera" && (
            <div className="flex flex-col items-center space-y-4">
              <div className="relative w-full max-w-sm h-72 bg-slate-950 rounded-2xl overflow-hidden border-2 border-slate-800 shadow-inner flex flex-col items-center justify-center">
                {/* Live Camera Video Feed */}
                <video
                  ref={videoRef}
                  playsInline
                  muted
                  className={`absolute inset-0 w-full h-full object-cover ${
                    cameraActive ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                />

                {/* Laser animation when scanning */}
                <div className="absolute inset-x-4 h-0.5 bg-red-500 shadow-[0_0_15px_#ef4444] animate-bounce top-1/2 z-10" />

                {/* Viewfinder Reticle Corners */}
                <div className="relative z-10 w-48 h-48 border-2 border-dashed border-amber-400/80 rounded-2xl flex flex-col items-center justify-center p-3 text-center">
                  <div className="absolute top-0 left-0 w-5 h-5 border-t-4 border-l-4 border-amber-400 -mt-1 -ml-1 rounded-tl-lg" />
                  <div className="absolute top-0 right-0 w-5 h-5 border-t-4 border-r-4 border-amber-400 -mt-1 -mr-1 rounded-tr-lg" />
                  <div className="absolute bottom-0 left-0 w-5 h-5 border-b-4 border-l-4 border-amber-400 -mb-1 -ml-1 rounded-bl-lg" />
                  <div className="absolute bottom-0 right-0 w-5 h-5 border-b-4 border-r-4 border-amber-400 -mb-1 -mr-1 rounded-br-lg" />

                  {scanning ? (
                    <div className="bg-slate-900/90 text-amber-300 px-3 py-1.5 rounded-lg text-xs font-mono animate-pulse border border-amber-400/40">
                      Reading Encrypted QR...
                    </div>
                  ) : detectedPackage ? (
                    <div className="bg-emerald-900/90 text-emerald-200 px-3 py-2 rounded-xl text-xs font-mono flex flex-col items-center border border-emerald-400/50">
                      <ShieldCheck className="w-6 h-6 text-emerald-400 mb-0.5" />
                      <span>FSSAI VERIFIED!</span>
                    </div>
                  ) : (
                    <div className="text-slate-300 text-xs flex flex-col items-center gap-1 drop-shadow-md">
                      <QrCode className="w-10 h-10 text-white/90" />
                      <span className="text-[11px] font-semibold text-white">Align Barcode in frame</span>
                    </div>
                  )}
                </div>

                <div className="absolute bottom-2 text-[10px] text-slate-300 font-mono bg-black/60 px-2.5 py-0.5 rounded-full z-10">
                  {cameraActive ? "Live Camera Active (60 FPS)" : "Scanner Sensor Ready"}
                </div>
              </div>

              {cameraError && (
                <div className="w-full max-w-sm p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Camera note:</span> {cameraError}
                  </div>
                </div>
              )}

              {/* Verified Result Card */}
              {detectedPackage ? (
                <div className="w-full max-w-md p-4 bg-emerald-50 border border-emerald-300 rounded-xl space-y-2 text-left animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      Authentic IRCTC Meal Tray Decoded
                    </span>
                    <span className="font-mono text-emerald-700 text-xs font-bold">
                      {detectedPackage.packageId}
                    </span>
                  </div>

                  <p className="text-xs text-slate-800 font-medium">
                    <strong className="text-slate-900">{detectedPackage.trainName}</strong> | Coach:{" "}
                    <strong>{detectedPackage.coach}</strong>, Seat: <strong>{detectedPackage.seat}</strong>
                  </p>

                  <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600 bg-white/80 p-2 rounded-lg border border-emerald-200">
                    <div>
                      Caterer: <span className="font-semibold text-slate-800">{detectedPackage.vendorName}</span>
                    </div>
                    <div>
                      FSSAI Lic: <span className="font-mono font-bold text-slate-800">{detectedPackage.fssaiLicense}</span>
                    </div>
                    <div>
                      Packaged: <span className="font-semibold text-slate-800">{detectedPackage.packagedTime}</span>
                    </div>
                    <div>
                      Category:{" "}
                      <span
                        className={`font-bold ${
                          detectedPackage.category === "Veg" ? "text-emerald-700" : "text-rose-700"
                        }`}
                      >
                        {detectedPackage.category}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleConfirmSelection(detectedPackage)}
                    className="w-full mt-2 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Check className="w-4 h-4" /> Apply Coordinates to Audit Form
                  </button>
                </div>
              ) : (
                <div className="w-full max-w-md text-center space-y-2">
                  <p className="text-xs text-slate-500 font-medium">
                    Click a train meal packaging below to simulate instant laser detection:
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    <button
                      onClick={() => handleSimulateScan(SAMPLE_MEAL_PACKAGES[0])}
                      disabled={scanning}
                      className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-orange-50 hover:text-orange-700 border border-slate-300 rounded-lg font-bold transition flex items-center gap-1.5 shadow-xs"
                    >
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      Scan Vande Bharat Tray
                    </button>
                    <button
                      onClick={() => handleSimulateScan(SAMPLE_MEAL_PACKAGES[1])}
                      disabled={scanning}
                      className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-orange-50 hover:text-orange-700 border border-slate-300 rounded-lg font-bold transition flex items-center gap-1.5 shadow-xs"
                    >
                      <span className="w-2 h-2 rounded-full bg-rose-500" />
                      Scan Rajdhani Thali
                    </button>
                    <button
                      onClick={() => handleSimulateScan(SAMPLE_MEAL_PACKAGES[3])}
                      disabled={scanning}
                      className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-orange-50 hover:text-orange-700 border border-slate-300 rounded-lg font-bold transition flex items-center gap-1.5 shadow-xs"
                    >
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      Scan Tejas Snack Box
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: Physical Realistic Tray Cards */}
          {activeTab === "preset" && (
            <div className="space-y-3">
              <p className="text-xs text-slate-500">
                Select an authorized meal tray packaging to inspect its FSSAI barcode and fill the audit coordinates:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SAMPLE_MEAL_PACKAGES.map((pkg) => (
                  <div
                    key={pkg.packageId}
                    className="p-4 rounded-xl border border-slate-200 hover:border-orange-500 hover:shadow-md bg-white transition flex flex-col justify-between relative group"
                  >
                    <div>
                      {/* Top Bar with Veg / Non-Veg Indicator */}
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                          {pkg.trainNumber} • {pkg.mealType}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {/* Authentic Veg / Non-veg symbol */}
                          <span
                            className={`w-3.5 h-3.5 border flex items-center justify-center rounded-xs ${
                              pkg.category === "Veg"
                                ? "border-emerald-600"
                                : "border-rose-600"
                            }`}
                          >
                            <span
                              className={`w-2 h-2 rounded-full ${
                                pkg.category === "Veg"
                                  ? "bg-emerald-600"
                                  : "bg-rose-600"
                              }`}
                            />
                          </span>
                          <span className="text-[11px] font-bold text-slate-700">{pkg.category}</span>
                        </div>
                      </div>

                      <h4 className="text-xs font-bold text-slate-900 group-hover:text-orange-600 transition">
                        {pkg.trainName}
                      </h4>

                      <div className="mt-1 text-[11px] text-slate-600 space-y-0.5">
                        <p>
                          Coach: <strong className="text-slate-800">{pkg.coach}</strong> | Berth:{" "}
                          <strong className="text-slate-800">{pkg.seat}</strong>
                        </p>
                        <p>
                          Contractor: <span className="text-slate-800">{pkg.vendorName}</span>
                        </p>
                      </div>

                      {/* Barcode & Security Sticker */}
                      <div className="mt-2.5 p-2 bg-slate-50 rounded-lg border border-slate-200 text-[10px] font-mono text-slate-500 space-y-1">
                        <div className="flex justify-between">
                          <span>BATCH: {pkg.batchNumber}</span>
                          <span className="text-emerald-700 font-bold">SEAL: INTACT</span>
                        </div>
                        <div>FSSAI: {pkg.fssaiLicense}</div>
                      </div>
                    </div>

                    <button
                      onClick={() => handleConfirmSelection(pkg)}
                      className="mt-3 w-full py-2 bg-slate-900 group-hover:bg-orange-600 text-white rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5"
                    >
                      <Check className="w-3.5 h-3.5 text-amber-400" /> Use This Meal Packaging
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
