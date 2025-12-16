// backend/routes/testRoutes.js
import express from "express";
import {
  getTopics,
  getQuestions,
  submitQuiz,
  getStats,
  getLeaderboard,
  generateCertificate,
} from "../controllers/testController.js";

const router = express.Router();

// Get all topics for a role
router.get("/:role/topics", getTopics);

// Get 20 MCQs for a role + topic
router.get("/:role/:topic", getQuestions);

// Submit test result
router.post("/submit", submitQuiz);

// Get stats for graph, attempts count, etc.
router.get("/stats/:role", getStats);

// Leaderboard (Fixed → removed '?')
router.get("/leaderboard/:role", getLeaderboard);
router.get("/leaderboard/:role/:topic", getLeaderboard);

// Certificate route
router.post("/certificate", generateCertificate);

export default router;
