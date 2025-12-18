import mongoose from "mongoose";

const descriptionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
    },
subtitle: {
      type: String,
    },
    description: {
      type: String,
    },
    image: {
      type: String,
    },
    videourl: {
      type: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model("description", descriptionSchema);
