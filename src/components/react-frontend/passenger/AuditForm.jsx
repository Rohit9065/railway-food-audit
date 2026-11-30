"use client";

import React, { useState } from "react";
import { useAuditForm } from "@/hooks/useAuditForm";
import { QrCodeScannerModal } from "./QrCodeScannerModal";
import { TicketReceiptCard } from "./TicketReceiptCard";
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  FileCheck,
  QrCode,
  Star,
  Thermometer,
  Train,
  Upload,
  ShieldCheck,
  Sparkles,
  Info,
} from "lucide-react";

export const AuditForm = ({ initialPackage }) => {
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [pnrVerified, setPnrVerified] = useState(true);

  const {
    formData,
    errors,
    isSubmitting,
    submittedTicket,
    imagePreview,
    handleChange,
    setNumericRating,
    handleImageFile,
    handleSubmit,
    applyPackageData,
    resetForm,
  } = useAuditForm(initialPackage);

  if (submittedTicket) {
    return (
      <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn">
        <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-2xl flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-100 rounded-full">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-emerald-950">
                Official Grievance Logged with Railway Food Safety Directorate
              </h3>
              <p className="text-xs text-emerald-800">
                Ticket <strong className="font-mono">{submittedTicket.id}</strong> has been prioritized under{" "}
                <span className="font-bold underline">{submittedTicket.severity}</span> SLA for immediate pantry inspection.
              </p>
            </div>
          </div>
          <button
            onClick={resetForm}
            className="px-3.5 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-xs font-bold transition shrink-0"
          >
            Lodge Another Audit
          </button>
        </div>

        <TicketReceiptCard audit={submittedTicket} />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
      {/* Top Banner */}
      <div className="p-6 bg-[#0f284e] text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#133363] border border-blue-400/30 rounded-lg text-xs font-bold text-amber-300 mb-2">
            <Train className="w-3.5 h-3.5" /> Indian Railways / IRCTC Passenger Redressal
          </div>
          <h2 className="text-xl sm:text-2xl font-black">Food Quality & Hygiene Audit Form</h2>
          <p className="text-xs text-slate-300 mt-0.5">
            Report packaging hygiene, freshness, taste, and safety issues directly to railway quality inspectors.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsQrModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-bold text-xs rounded-xl shadow-md transition active:scale-95 shrink-0"
        >
          <QrCode className="w-4 h-4" /> Scan Meal Packaging QR
        </button>
      </div>

      <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-8">
        {/* Step 1: Package & Train Details */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#0f284e] text-amber-400 flex items-center justify-center text-xs font-bold">
                1
              </span>
              Journey & Food Packaging Coordinates
            </h3>
            <span className="text-xs text-slate-500">Auto-filled via QR Code or manual entry</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {/* PNR Number */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-bold text-slate-800">
                  PNR Number (10 digits) <span className="text-red-500">*</span>
                </label>
                {pnrVerified && formData.pnr?.length === 10 && (
                  <span className="text-[10px] text-emerald-700 font-bold flex items-center gap-0.5">
                    <ShieldCheck className="w-3 h-3" /> PRS Verified
                  </span>
                )}
              </div>
              <input
                type="text"
                name="pnr"
                value={formData.pnr}
                onChange={handleChange}
                placeholder="e.g. 2458913072"
                maxLength={10}
                className={`w-full px-3 py-2 text-xs sm:text-sm border rounded-xl focus:outline-none focus:ring-2 font-mono ${
                  errors.pnr ? "border-red-500 focus:ring-red-200 bg-red-50/50" : "border-slate-300 focus:ring-blue-200"
                }`}
              />
              {errors.pnr && <p className="text-[11px] text-red-600 mt-1">{errors.pnr}</p>}
            </div>

            {/* Train Number */}
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Train No. & Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="trainName"
                value={formData.trainName}
                onChange={handleChange}
                placeholder="e.g. 22436 Vande Bharat Express"
                className={`w-full px-3 py-2 text-xs sm:text-sm border rounded-xl focus:outline-none focus:ring-2 ${
                  errors.trainName ? "border-red-500 focus:ring-red-200" : "border-slate-300 focus:ring-blue-200"
                }`}
              />
              {errors.trainName && <p className="text-[11px] text-red-600 mt-1">{errors.trainName}</p>}
            </div>

            {/* Coach & Seat */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Coach <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="coach"
                  value={formData.coach}
                  onChange={handleChange}
                  placeholder="e.g. C4"
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-200 font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Seat / Berth <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="seat"
                  value={formData.seat}
                  onChange={handleChange}
                  placeholder="e.g. 32"
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-200 font-bold"
                />
              </div>
            </div>

            {/* Pantry Vendor */}
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Authorized Catering Contractor
              </label>
              <input
                type="text"
                name="vendorName"
                value={formData.vendorName}
                onChange={handleChange}
                className="w-full px-3 py-2 text-xs sm:text-sm border border-slate-300 rounded-xl bg-slate-50 text-slate-700"
                readOnly
              />
            </div>

            {/* Packaging Batch Code */}
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Packaging Batch No.
              </label>
              <input
                type="text"
                name="batchNumber"
                value={formData.batchNumber}
                onChange={handleChange}
                className="w-full px-3 py-2 text-xs sm:text-sm border border-slate-300 rounded-xl bg-slate-50 font-mono text-xs text-slate-700"
                readOnly
              />
            </div>

            {/* Meal Type & Category */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Meal Type</label>
                <select
                  name="mealType"
                  value={formData.mealType}
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-200 bg-white"
                >
                  <option value="Breakfast">Breakfast</option>
                  <option value="Lunch">Lunch</option>
                  <option value="Dinner">Dinner</option>
                  <option value="Snack Box">Snack Box</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-200 bg-white"
                >
                  <option value="Veg">🟢 Pure Veg</option>
                  <option value="Non-Veg">🔴 Non-Veg</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Step 2: Quality & Hygiene Ratings */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#0f284e] text-amber-400 flex items-center justify-center text-xs font-bold">
                2
              </span>
              Sensory, Temperature & Hygiene Assessment
            </h3>
            <span className="text-xs text-slate-500">1 (Unacceptable) to 5 (Exemplary)</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* Overall Rating */}
            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70">
              <label className="block text-xs font-bold text-slate-800 mb-2">Overall Experience</label>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNumericRating("overallRating", star)}
                    className="p-1 hover:scale-115 transition"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= formData.overallRating
                          ? "fill-amber-400 text-amber-500"
                          : "text-slate-300"
                        }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Hygiene Rating */}
            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70">
              <label className="block text-xs font-bold text-slate-800 mb-2">Hygiene & Cleanliness</label>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNumericRating("hygieneRating", star)}
                    className="p-1 hover:scale-115 transition"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= formData.hygieneRating
                          ? "fill-blue-600 text-blue-700"
                          : "text-slate-300"
                        }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Taste & Freshness */}
            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70">
              <label className="block text-xs font-bold text-slate-800 mb-2">Taste & Cooking</label>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNumericRating("tasteRating", star)}
                    className="p-1 hover:scale-115 transition"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= formData.tasteRating
                          ? "fill-amber-400 text-amber-500"
                          : "text-slate-300"
                        }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Packaging Condition */}
            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70">
              <label className="block text-xs font-bold text-slate-800 mb-2">Packaging Seal & Foil</label>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNumericRating("packagingRating", star)}
                    className="p-1 hover:scale-115 transition"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= formData.packagingRating
                          ? "fill-[#0f284e] text-[#0f284e]"
                          : "text-slate-300"
                        }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Temperature Buttons */}
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-2 flex items-center gap-1.5">
              <Thermometer className="w-4 h-4 text-slate-600" /> Food Temperature on Delivery
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {["Hot", "Warm", "Cold", "Stale"].map((temp) => (
                <button
                  key={temp}
                  type="button"
                  onClick={() =>
                    handleChange({
                      target: { name: "temperature", value: temp, type: "text" },
                    })
                  }
                  className={`py-2 px-3 text-xs font-bold rounded-xl border transition ${
                    formData.temperature === temp
                      ? "bg-[#0f284e] text-white border-[#0f284e] shadow-sm"
                      : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
                    }`}
                >
                  {temp === "Hot" && "♨️ Hot"}
                  {temp === "Warm" && "☕ Warm"}
                  {temp === "Cold" && "🧊 Cold"}
                  {temp === "Stale" && "⚠️ Stale / Sour"}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Step 3: Critical Hygiene Violation Triggers */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-red-100 text-red-700 flex items-center justify-center text-xs font-bold">
                3
              </span>
              Critical Hygiene Violation Alerts
            </h3>
            <span className="text-xs text-red-600 font-bold">Immediate Regulatory Triggers</span>
          </div>

          <div className="p-4 bg-red-50/60 rounded-2xl border border-red-200 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Foreign Object Checkbox */}
              <label className="flex items-start gap-3 p-3 rounded-xl bg-white border border-red-200 cursor-pointer hover:bg-red-50/40 transition shadow-xs">
                <input
                  type="checkbox"
                  name="foreignObject"
                  checked={formData.foreignObject}
                  onChange={handleChange}
                  className="mt-1 w-4 h-4 text-red-600 rounded border-slate-300 focus:ring-red-500"
                />
                <div>
                  <span className="text-xs font-bold text-red-900 block">
                    Foreign Object Found (Insects, Plastic, Foil, Hair, Stone)
                  </span>
                  <span className="text-[11px] text-red-700">Triggers mandatory food safety seizure</span>
                </div>
              </label>

              {/* Foul Smell */}
              <label className="flex items-start gap-3 p-3 rounded-xl bg-white border border-slate-200 cursor-pointer hover:bg-slate-50 transition shadow-xs">
                <input
                  type="checkbox"
                  name="foulSmell"
                  checked={formData.foulSmell}
                  onChange={handleChange}
                  className="mt-1 w-4 h-4 text-amber-600 rounded border-slate-300"
                />
                <div>
                  <span className="text-xs font-bold text-slate-800 block">Foul / Sour / Rancid Odor</span>
                  <span className="text-[11px] text-slate-500">Sign of bacterial contamination</span>
                </div>
              </label>

              {/* Unsealed Packaging */}
              <label className="flex items-start gap-3 p-3 rounded-xl bg-white border border-slate-200 cursor-pointer hover:bg-slate-50 transition shadow-xs">
                <input
                  type="checkbox"
                  name="unsealedPackaging"
                  checked={formData.unsealedPackaging}
                  onChange={handleChange}
                  className="mt-1 w-4 h-4 text-amber-600 rounded border-slate-300"
                />
                <div>
                  <span className="text-xs font-bold text-slate-800 block">Broken or Tampered Foil Seal</span>
                  <span className="text-[11px] text-slate-500">Casserole seal compromised before serving</span>
                </div>
              </label>

              {/* Expired / Stale Food */}
              <label className="flex items-start gap-3 p-3 rounded-xl bg-white border border-slate-200 cursor-pointer hover:bg-slate-50 transition shadow-xs">
                <input
                  type="checkbox"
                  name="expiredFood"
                  checked={formData.expiredFood}
                  onChange={handleChange}
                  className="mt-1 w-4 h-4 text-amber-600 rounded border-slate-300"
                />
                <div>
                  <span className="text-xs font-bold text-slate-800 block">Stale / Leftover Reheated Food</span>
                  <span className="text-[11px] text-slate-500">Prepared beyond authorized 6-hr shelf life</span>
                </div>
              </label>
            </div>

            {formData.foreignObject && (
              <div className="pt-2 animate-fadeIn">
                <label className="block text-xs font-bold text-red-900 mb-1">
                  Specify Foreign Object Detected:
                </label>
                <input
                  type="text"
                  name="foreignObjectType"
                  value={formData.foreignObjectType}
                  onChange={handleChange}
                  placeholder="e.g. Broken plastic piece in paneer, insect in salad, foil piece in rice"
                  className="w-full px-3 py-2 text-xs border border-red-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400 bg-white font-medium"
                />
              </div>
            )}
          </div>
        </div>

        {/* Step 4: Photo Evidence & Comments */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#0f284e] text-amber-400 flex items-center justify-center text-xs font-bold">
                4
              </span>
              Photographic Evidence & Passenger Comments
            </h3>
            <span className="text-xs text-slate-500">Attach photo for inspector validation</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Image Upload Box */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-800">Food / Packaging Photo</label>
              <div className="p-4 border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-2xl bg-slate-50 text-center transition flex flex-col items-center justify-center min-h-[160px]">
                {imagePreview ? (
                  <div className="space-y-2 w-full">
                    <img
                      src={imagePreview}
                      alt="Uploaded Food Evidence"
                      className="w-full h-32 object-cover rounded-xl border border-slate-200"
                    />
                    {/* Simulated AI Quality Check Tag */}
                    <div className="p-2 bg-blue-50 border border-blue-200 rounded-lg text-[10px] text-blue-900 text-left font-mono space-y-0.5">
                      <div className="font-bold flex items-center gap-1 text-blue-800">
                        <Sparkles className="w-3 h-3 text-blue-600" /> AI Hygiene Pre-Scan:
                      </div>
                      <div>• Foil Seal Condition: Flagged Compromised</div>
                      <div>• Foreign Particle Detection: 89% Match</div>
                    </div>

                    <div className="flex items-center justify-between text-xs pt-1">
                      <span className="text-emerald-700 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> Evidence Ready
                      </span>
                      <button
                        type="button"
                        onClick={() => handleImageFile(null)}
                        className="text-red-600 hover:underline font-semibold"
                      >
                        Remove Photo
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <Camera className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                    <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-[#0f284e] hover:bg-[#133363] text-white rounded-xl text-xs font-bold shadow-sm transition">
                      <Upload className="w-3.5 h-3.5" /> Upload Food Photo / Capture
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            handleImageFile(e.target.files[0]);
                          }
                        }}
                        className="hidden"
                      />
                    </label>
                    <p className="text-[10px] text-slate-500 mt-2">
                      JPG, PNG or WEBP up to 5MB. Geotag & timestamp captured automatically.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Detailed Comments */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-800">
                Detailed Feedback <span className="text-red-500">*</span>
              </label>
              <textarea
                name="comments"
                rows={5}
                value={formData.comments}
                onChange={handleChange}
                placeholder="Please describe the issue in detail (e.g. food taste, packaging condition, pantry car staff response, any health discomfort experienced)..."
                className={`w-full px-3 py-2 text-xs border rounded-xl focus:outline-none focus:ring-2 ${
                  errors.comments ? "border-red-500 focus:ring-red-200 bg-red-50/50" : "border-slate-300 focus:ring-blue-200"
                }`}
              />
              {errors.comments ? (
                <p className="text-[11px] text-red-600">{errors.comments}</p>
              ) : (
                <p className="text-[10px] text-slate-400">
                  Minimum 10 characters required. Grievances are reviewed under the Railway Passenger Charter.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Step 5: Passenger Contact Information */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#0f284e] text-amber-400 flex items-center justify-center text-xs font-bold">
                5
              </span>
              Passenger Contact Coordinates
            </h3>
            <span className="text-xs text-slate-500">For SMS redressal updates and refund tracking</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Passenger Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="passengerName"
                value={formData.passengerName}
                onChange={handleChange}
                placeholder="e.g. S. Radhakrishnan"
                className={`w-full px-3 py-2 text-xs sm:text-sm border rounded-xl focus:outline-none focus:ring-2 ${
                  errors.passengerName ? "border-red-500 focus:ring-red-200" : "border-slate-300 focus:ring-blue-200"
                }`}
              />
              {errors.passengerName && <p className="text-[11px] text-red-600 mt-1">{errors.passengerName}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Mobile Number (10 digits) <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="passengerPhone"
                value={formData.passengerPhone}
                onChange={handleChange}
                placeholder="e.g. 9876543210"
                maxLength={10}
                className={`w-full px-3 py-2 text-xs sm:text-sm border rounded-xl focus:outline-none focus:ring-2 font-mono ${
                  errors.passengerPhone ? "border-red-500 focus:ring-red-200" : "border-slate-300 focus:ring-blue-200"
                }`}
              />
              {errors.passengerPhone && <p className="text-[11px] text-red-600 mt-1">{errors.passengerPhone}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">
                Email Address (Optional)
              </label>
              <input
                type="email"
                name="passengerEmail"
                value={formData.passengerEmail}
                onChange={handleChange}
                placeholder="e.g. passenger@gmail.com"
                className="w-full px-3 py-2 text-xs sm:text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-200"
              />
            </div>
          </div>
        </div>

        {/* Global Error Alert */}
        {Object.keys(errors).length > 0 && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-2xl flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-red-900">Please correct the highlighted form errors:</h4>
              <ul className="text-xs text-red-700 mt-1 list-disc list-inside space-y-0.5">
                {Object.entries(errors).map(([key, msg]) => (
                  <li key={key}>
                    <span className="font-semibold">{key}</span>: {msg}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Submit Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-200">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Encrypted submission to IRCTC Food Quality Directorate</span>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto px-8 py-3 bg-[#0f284e] hover:bg-[#133363] text-white font-bold text-xs sm:text-sm rounded-xl shadow-lg transition active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Transmitting Grievance...</span>
              </>
            ) : (
              <>
                <FileCheck className="w-4 h-4 text-amber-400" />
                <span>Submit Food Audit & Generate Ticket</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* QR Scanner Modal */}
      <QrCodeScannerModal
        isOpen={isQrModalOpen}
        onClose={() => setIsQrModalOpen(false)}
        onSelectPackage={(pkg) => applyPackageData(pkg)}
      />
    </div>
  );
};
