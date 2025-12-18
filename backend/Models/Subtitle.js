import mongoose from "mongoose";

const SubtitleSchema = new mongoose.Schema({
  description: {
    type: String,
    required: true,
  },
  ImageUrl: {
    type: String,
    required: true,
  },
  videoUrl: {
    type: String,
    required: true,
  },
});
export default mongoose.model("Subtitle", SubtitleSchema);
