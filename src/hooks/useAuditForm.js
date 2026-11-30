"use client";

import { useState, useCallback } from "react";
import { AuditFormSchema } from "@/lib/validations/auditSchema";
import { useAuditStore } from "@/store/auditStore";

// Custom hook to manage passenger audit form inputs, file uploads, and Zod validation
export function useAuditForm(initialPackage) {
  const addAudit = useAuditStore((state) => state.addAudit);

  // Controlled form state
  const [formData, setFormData] = useState({
    pnr: initialPackage?.pnrExample || "2458913072",
    trainNumber: initialPackage?.trainNumber || "22436",
    trainName: initialPackage?.trainName || "Vande Bharat Express",
    coach: initialPackage?.coach || "C4",
    seat: initialPackage?.seat || "32",
    vendorId: initialPackage?.vendorId || "VND-IRCTC-NORTH",
    vendorName: initialPackage?.vendorName || "IRCTC Base Kitchen - Anand Vihar",
    batchNumber: initialPackage?.batchNumber || "VB-ANVT-LUNCH-B4",
    mealType: initialPackage?.mealType || "Lunch",
    category: initialPackage?.category || "Veg",

    passengerName: "",
    passengerPhone: "",
    passengerEmail: "",

    overallRating: 3,
    hygieneRating: 3,
    tasteRating: 3,
    packagingRating: 4,
    temperature: "Warm",

    foreignObject: false,
    foreignObjectType: "",
    foulSmell: false,
    unsealedPackaging: false,
    expiredFood: false,
    undercooked: false,

    comments: "",
    evidenceImageUrl: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  // Auto-populate form when a new package is selected or scanned
  const applyPackageData = useCallback((pkg) => {
    setFormData((prev) => ({
      ...prev,
      pnr: pkg.pnrExample,
      trainNumber: pkg.trainNumber,
      trainName: pkg.trainName,
      coach: pkg.coach,
      seat: pkg.seat,
      vendorId: pkg.vendorId,
      vendorName: pkg.vendorName,
      batchNumber: pkg.batchNumber,
      mealType: pkg.mealType,
      category: pkg.category,
    }));
  }, []);

  // Generic controlled input change handler
  const handleChange = useCallback((e) => {
    const { name, value, type } = e.target;
    const checked = e.target.checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear field-specific error as user types
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const newErr = { ...prev };
      delete newErr[name];
      return newErr;
    });
  }, []);

  const setNumericRating = useCallback((field, rating) => {
    setFormData((prev) => ({ ...prev, [field]: rating }));
  }, []);

  // Handle local photo upload and generate preview data URL
  const handleImageFile = useCallback((file) => {
    if (!file || !file.size) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result;
      setImagePreview(base64String);
      setFormData((prev) => ({ ...prev, evidenceImageUrl: base64String }));
    };
    reader.readAsDataURL(file);
  }, []);

  // Submit form and validate against schema
  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      setIsSubmitting(true);
      setErrors({});

      // Validate inputs
      const result = AuditFormSchema.safeParse(formData);

      if (!result.success) {
        const fieldErrors = {};
        result.error.errors.forEach((err) => {
          if (err.path[0]) {
            fieldErrors[err.path[0].toString()] = err.message;
          }
        });
        setErrors(fieldErrors);
        setIsSubmitting(false);
        return;
      }

      // Compute severity level based on reported conditions
      let severity = "Low";
      if (formData.foreignObject) {
        severity = "Critical";
      } else if (formData.foulSmell || formData.expiredFood || formData.hygieneRating <= 2) {
        severity = "High";
      } else if (formData.unsealedPackaging || formData.undercooked || formData.temperature === "Cold") {
        severity = "Medium";
      }

      const newTicketId = `RAIL-AUD-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

      const newAuditRecord = {
        id: newTicketId,
        createdAt: new Date().toISOString(),
        packageInfo: {
          packageId: `PKG-${formData.trainNumber}-${Date.now().toString().slice(-4)}`,
          trainNumber: formData.trainNumber,
          trainName: formData.trainName,
          pnrExample: formData.pnr,
          coach: formData.coach,
          seat: formData.seat,
          vendorId: formData.vendorId,
          vendorName: formData.vendorName,
          kitchenLocation: "Authorized Base Kitchen Hub",
          fssaiLicense: "10014011002233",
          batchNumber: formData.batchNumber,
          packagedDate: new Date().toISOString().split("T")[0],
          packagedTime: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          mealType: formData.mealType,
          category: formData.category,
          menuItems: ["Standard Approved IRCTC Thali Pack"],
        },
        passengerName: formData.passengerName,
        passengerPhone: formData.passengerPhone,
        passengerEmail: formData.passengerEmail,
        ratings: {
          overall: formData.overallRating,
          hygiene: formData.hygieneRating,
          taste: formData.tasteRating,
          packaging: formData.packagingRating,
          temperature: formData.temperature,
        },
        hygieneIssues: {
          foreignObject: formData.foreignObject,
          foreignObjectType: formData.foreignObjectType,
          foulSmell: formData.foulSmell,
          unsealedPackaging: formData.unsealedPackaging,
          expiredFood: formData.expiredFood,
          undercooked: formData.undercooked,
          cleanlinessRating: formData.hygieneRating,
        },
        comments: formData.comments,
        evidenceImageUrl: formData.evidenceImageUrl || imagePreview || undefined,
        status: severity === "Critical" ? "Under Review" : "Reported",
        severity,
        assignedInspector: "Chief Railway Food Safety Inspector (Assigned)",
        penaltyAmount: 0,
        officialResolutionNotes: "Audit receipt acknowledged by automated system.",
        updatedAt: new Date().toISOString(),
      };

      setTimeout(() => {
        addAudit(newAuditRecord);
        setSubmittedTicket(newAuditRecord);
        setIsSubmitting(false);
      }, 600);
    },
    [formData, imagePreview, addAudit]
  );

  const resetForm = useCallback(() => {
    setSubmittedTicket(null);
    setImagePreview(null);
    setErrors({});
  }, []);

  return {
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
  };
}
