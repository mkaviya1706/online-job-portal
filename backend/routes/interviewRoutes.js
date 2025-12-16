// backend/routes/interviewRoutes.js
import express from "express";
import { getInterviewQuestions } from "../controllers/interviewController.js";

const router = express.Router();

// /api/interview/questions/:role
router.get("/questions/:role", getInterviewQuestions);

export default router;
