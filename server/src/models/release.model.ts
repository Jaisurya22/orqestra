import mongoose, { Schema } from "mongoose";

const releaseSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    version: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: ["planned", "in-progress", "released", "cancelled"],
      default: "planned",
    },
  },
  {
    timestamps: true,
  }
);

export const Release = mongoose.model("Release", releaseSchema);