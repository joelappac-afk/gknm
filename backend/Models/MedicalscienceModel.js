import mongoose from "mongoose";

const MedicalSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    iconImage: {
      type: String,
      required: true,
    },

    bannerImage: {
      type: String,
      required: true,
    },

    footer: {
      type: String,
    },

    sidebar: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Sidebar",
      },
    ],
    maintitle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MainTitle",
    },

    subtitle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subtitle",
    },

    Description: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Description",
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Medical", MedicalSchema);
