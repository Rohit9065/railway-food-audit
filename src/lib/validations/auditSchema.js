import { z } from "zod";

// Passenger audit submission validation schema
export const AuditFormSchema = z.object({
  // Journey & Packaging
  pnr: z
    .string()
    .min(10, "PNR must be 10 digits")
    .max(10, "PNR must be 10 digits")
    .regex(/^\d{10}$/, "PNR must contain numbers only"),

  trainNumber: z
    .string()
    .min(4, "Train number must be 4 or 5 digits")
    .max(5, "Train number is at most 5 digits")
    .regex(/^\d+$/, "Train number must be numeric"),

  trainName: z.string().min(2, "Train name is required"),
  coach: z.string().min(1, "Coach is required").max(5, "Coach identifier too long"),
  seat: z.string().min(1, "Seat number is required").max(4, "Invalid seat number"),

  vendorId: z.string().min(1, "Catering contractor is required"),
  vendorName: z.string().min(1, "Vendor name is required"),
  batchNumber: z.string().min(1, "Batch number is required"),
  mealType: z.enum(["Breakfast", "Lunch", "Dinner", "Snack Box"]),
  category: z.enum(["Veg", "Non-Veg"]),

  // Passenger Info
  passengerName: z.string().min(3, "Name must be at least 3 characters"),
  passengerPhone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian mobile number"),
  passengerEmail: z.string().email("Invalid email address").optional().or(z.literal("")),

  // Ratings
  overallRating: z.number().min(1).max(5),
  hygieneRating: z.number().min(1).max(5),
  tasteRating: z.number().min(1).max(5),
  packagingRating: z.number().min(1).max(5),
  temperature: z.enum(["Hot", "Warm", "Cold", "Stale"]),

  // Hygiene Checkboxes
  foreignObject: z.boolean().default(false),
  foreignObjectType: z.string().optional(),
  foulSmell: z.boolean().default(false),
  unsealedPackaging: z.boolean().default(false),
  expiredFood: z.boolean().default(false),
  undercooked: z.boolean().default(false),

  // Passenger Comments
  comments: z
    .string()
    .min(10, "Please provide at least 10 characters describing the food condition")
    .max(500, "Comments cannot exceed 500 characters"),

  evidenceImageUrl: z.string().optional(),
});

// Inspector action validation schema
export const InspectorActionSchema = z.object({
  ticketId: z.string(),
  status: z.enum([
    "Reported",
    "Under Review",
    "Lab Sample Dispatched",
    "Vendor Show-Caused",
    "Penalty Imposed",
    "Resolved",
  ]),
  severity: z.enum(["Critical", "High", "Medium", "Low"]),
  penaltyAmount: z.number().min(0, "Penalty cannot be negative").optional(),
  officialNotes: z.string().min(5, "Action notes must be at least 5 characters"),
  inspectorName: z.string().min(2, "Inspector name is required"),
});
