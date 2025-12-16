import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
  question: { type: String, required: true }, // Question text
  options: [{ type: String, required: true }], // Multiple choice options
  correctAnswer: { type: String, required: true }, // Correct answer (one option)
});

const interviewSchema = new mongoose.Schema(
  {
    role: { type: String, required: true }, // Example: "Software Engineer"
    category: { type: String }, // Example: "React", "Node.js"
    questions: [questionSchema], // Array of questions (with options + answer)
  },
  { timestamps: true }
);

const Interview = mongoose.model("Interview", interviewSchema);

export default Interview;
