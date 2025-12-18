import mongoose from "mongoose";

const maintitleSchema = mongoose.Schema(
  {
    title: {
      type: String,
    },

    description: {
      type: String,
    },
    iconimage: {
      type: String,
      required: true,
    },
    bannerimage: {
      type: String,
      required: true,
    },
    footer: {
      type: String,
    },
  },
  { timestamps: true }
);
export default mongoose.model("maintitle", maintitleSchema);
