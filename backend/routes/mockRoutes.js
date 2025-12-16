import express from "express";
import MockInterview from "../models/mockInterviewModel.js";

const router = express.Router();

router.post("/save", async (req, res) => {
  try {
    const { answers, questions } = req.body;

    const newInterview = new MockInterview({
      user: req.user._id, // from auth middleware
      questions,
      answers,
    });

    await newInterview.save();
    res.json({ success: true, message: "Interview saved!" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error saving interview" });
  }
});

router.get("/user", async (req, res) => {
  const interviews = await MockInterview.find({ user: req.user._id });
  res.json(interviews);
});

// Admin can see all
router.get("/admin/all", async (req, res) => {
  const interviews = await MockInterview.find().populate("user", "name email");
  res.json(interviews);
});

// Employer can see applied candidates’ mock interview
router.get("/employer/:jobId", async (req, res) => {
  const { jobId } = req.params;
  // filter by job applications + interview
  const interviews = await MockInterview.find({ job: jobId }).populate("user", "name email");
  res.json(interviews);
});

export default router;
