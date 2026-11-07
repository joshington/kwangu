

import { z } from "zod";
import {LABOUR_SKILLS} from  "@/types/labourer";


export const labourerSchema = z.object({
  fullName: z.string().trim().min(3, "Full name is required"),

  age: z.coerce.number()
    .int()
    .min(18, "Worker must be at least 18 years old")
    .max(100, "Enter a valid age"),

  phoneNumber: z.string()
    .trim()
    .min(9, "Enter a valid phone number")
    .max(16, "Phone number is too long"),

  referralPhoneNumber: z.string()
    .trim()
    .max(16, "Phone number is too long")
    .optional(),

  location: z.object({
    district: z.string().trim().min(2, "District is required"),
    town: z.string().trim().min(2, "Town is required"),
    parish: z.string().optional(),
    village: z.string().optional(),
    landmark: z.string().optional(),
  }),

  skills: z.array(
    z.enum(LABOUR_SKILLS)
  ).min(1, "Select at least one skill"),

  experienceYears: z.coerce.number()
    .min(0, "Experience cannot be negative")
    .max(80, "Enter valid experience"),

  experienceDescription: z.string().optional(),

  availability: z.enum(["available", "unavailable"])
});

export type LabourerFormInput = z.input<
  typeof labourerSchema
>;

export type LabourerFormValues = z.output<
  typeof labourerSchema
>;
