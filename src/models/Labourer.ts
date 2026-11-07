


import mongoose, { Schema, Document, Model } from "mongoose";
import {
  LABOUR_SKILLS,
  LabourSkill,
} from "@/types/labourer";

/*
    export const LABOUR_SKILLS = [
  "Mason",
  "Plumber",
  "Carpenter",
  "Tile Fixer",
  "Terrazzo Fixer",
  "Supervisor",
] as const;

export type LabourSkill = (typeof LABOUR_SKILLS)[number];
*/


export interface ILabourer extends Document {
  fullName: string;
  age: number;
  phoneNumber: string;
  referralPhoneNumber?: string;

  location: {
    district: string;
    town: string;
    parish?: string;
    village?: string;
    landmark?: string;
  };

  skills: LabourSkill[];
  experienceYears: number;
  experienceDescription?: string;

  availability: "available" | "unavailable";

  membership: {
    status: "paid" | "unpaid" | "expired";
    amount: number;
    paidAt?: Date;
    expiresAt?: Date;
    paymentReference?: string;
  };

  verificationStatus: "pending" | "verified" | "rejected";

  createdAt: Date;
  updatedAt: Date;
}

const LabourerSchema = new Schema<ILabourer>(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    age: {
      type: Number,
      required: true,
      min: 18,
    },

    phoneNumber: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },

    referralPhoneNumber: {
      type: String,
      trim: true,
    },

    location: {
      district: { type: String, required: true, trim: true },
      town: { type: String, required: true, trim: true },
      parish: { type: String, trim: true },
      village: { type: String, trim: true },
      landmark: { type: String, trim: true },
    },

    skills: {
      type: [String],
      required: true,
      validate: {
        validator: (skills: string[]) =>
          skills.length > 0 &&
          skills.every((skill) =>
            LABOUR_SKILLS.includes(skill as LabourSkill)
          ),
        message: "Select at least one valid skill",
      },
    },

    experienceYears: {
      type: Number,
      required: true,
      min: 0,
    },

    experienceDescription: {
      type: String,
      trim: true,
    },

    availability: {
      type: String,
      enum: ["available", "unavailable"],
      default: "available",
    },

    membership: {
      status: {
        type: String,
        enum: ["paid", "unpaid", "expired"],
        default: "unpaid",
      },

      amount: {
        type: Number,
        default: 10000,
      },

      paidAt: Date,
      expiresAt: Date,
      paymentReference: String,
    },

    verificationStatus: {
      type: String,
      enum: ["pending", "verified", "rejected"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

// Avoid model recompilation during Next.js hot reloads.
const Labourer: Model<ILabourer> =
  (mongoose.models.Labourer as Model<ILabourer>) ||
  mongoose.model<ILabourer>("Labourer", LabourerSchema);

export default Labourer;
