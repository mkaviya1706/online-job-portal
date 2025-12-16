import mongoose from "mongoose";

const mockInterviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  job: { type: mongoose.Schema.Types.ObjectId, ref: "Job" }, // optional
  questions: [String],
  answers: [String],
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("MockInterview", mockInterviewSchema);
