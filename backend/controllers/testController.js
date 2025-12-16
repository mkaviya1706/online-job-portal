// backend/controllers/testController.js
import fs from "fs";
import path from "path";
import PDFDocument from "pdfkit";
import { v4 as uuidv4 } from "uuid";

// ----------------- Configuration -----------------
const DATA_DIR = path.join(process.cwd(), "data");
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

const RESULTS_FILE = path.join(DATA_DIR, "testResults.json");
if (!fs.existsSync(RESULTS_FILE)) fs.writeFileSync(RESULTS_FILE, JSON.stringify([]));

// Optional folder for static assets (certificate template / logos)
const STATIC_DIR = path.join(process.cwd(), "data_static");
if (!fs.existsSync(STATIC_DIR)) fs.mkdirSync(STATIC_DIR, { recursive: true });

// If you uploaded an image and want it on certificates, copy it to data_static or use absolute path.
// The image path (uploaded earlier) used below:
const CERT_TEMPLATE_IMG = "/mnt/data/43f2cd84-c1f1-4d68-b71f-9b2e5d44a74f.png";

// ----------------- Helper functions -----------------
const readResults = () => {
  try {
    const raw = fs.readFileSync(RESULTS_FILE, "utf8");
    return JSON.parse(raw || "[]");
  } catch (e) {
    return [];
  }
};

const writeResults = (arr) => {
  fs.writeFileSync(RESULTS_FILE, JSON.stringify(arr, null, 2));
};

// Normalize questions helpers (ensures id, options, correctIndex exist)
const normalizeQuestions = (arr) => {
  return (arr || []).map((q, idx) => {
    const id = q.id ?? `q_${idx}_${Math.random().toString(36).slice(2, 9)}`;
    const options = q.options && q.options.length >= 2 ? q.options : ["A", "B", "C", "D"];
    let correctIndex = typeof q.correctIndex === "number" ? q.correctIndex : -1;
    if (correctIndex < 0 && q.answer) {
      correctIndex = options.indexOf(q.answer);
      if (correctIndex < 0) correctIndex = 0;
    }
    return { id, question: q.question, options, correctIndex, answer: q.answer };
  });
};

const ensure20 = (arr) => {
  const normalized = normalizeQuestions(arr);
  if (normalized.length >= 20) return normalized.slice(0, 20);
  const out = [...normalized];
  let i = 0;
  while (out.length < 20) {
    if (normalized.length === 0) {
      out.push({
        id: `auto_${out.length}`,
        question: `Placeholder question ${out.length + 1}`,
        options: ["Option A", "Option B", "Option C", "Option D"],
        correctIndex: 0,
      });
    } else {
      const base = normalized[i % normalized.length];
      out.push({
        id: `${base.id}_${out.length}`,
        question: base.question,
        options: base.options,
        correctIndex: base.correctIndex,
      });
      i++;
    }
  }
  return out;
};

// ----------------- Test data (your existing dataset extended for id/options) -----------------
const testData = {
  "Full Stack Developer": {
    topics: {
      HTML: [
        { id: "fs_html_1", question: "Which tag is used to create a hyperlink?", options: ["<link>", "<a>", "<href>", "<anchor>"], answer: "<a>" },
        { id: "fs_html_2", question: "Which attribute defines inline CSS?", options: ["style", "css", "design", "inline"], answer: "style" },
      ],
      CSS: [
        { id: "fs_css_1", question: "Which property changes text color?", options: ["background-color", "color", "font-color", "text-style"], answer: "color" },
        { id: "fs_css_2", question: "Which unit is relative?", options: ["px", "em", "cm", "mm"], answer: "em" },
      ],
    },
  },
  "Software Engineer": {
    topics: {
      "Data Structures": [
        { id: "se_ds_1", question: "Which uses FIFO?", options: ["Stack", "Queue", "Tree", "Graph"], answer: "Queue" },
      ],
      Networking: [
        { id: "se_net_1", question: "Which protocol uses port 80?", options: ["HTTP", "FTP", "SMTP", "SSH"], answer: "HTTP" },
      ],
    },
  },
  "Data Scientist": {
    topics: {
      "Machine Learning": [
        { id: "ds_ml_1", question: "Which is supervised?", options: ["K-Means", "Linear Regression", "DBSCAN", "PCA"], answer: "Linear Regression" },
      ],
      Python: [
        { id: "ds_py_1", question: "Which library is for ML?", options: ["NumPy", "TensorFlow", "Pandas", "Matplotlib"], answer: "TensorFlow" },
      ],
    },
  },
  "UI/UX Designer": {
    topics: {
      "Design Principles": [
        { id: "ux_dp_1", question: "Which principle focuses on spacing?", options: ["Contrast", "Alignment", "Proximity", "Hierarchy"], answer: "Proximity" },
      ],
      "Figma Tools": [
        { id: "ux_figma_1", question: "Which feature supports prototyping?", options: ["Frames", "Components", "Prototype Tab", "Layers"], answer: "Prototype Tab" },
      ],
    },
  },
  "HR Manager": {
    topics: {
      "Recruitment Process": [
        { id: "hr_rec_1", question: "Which round tests communication?", options: ["Aptitude", "Technical", "HR Interview", "Managerial"], answer: "HR Interview" },
      ],
      "Company Ethics": [
        { id: "hr_eth_1", question: "Which is unethical?", options: ["Transparency", "Harassment", "Respect", "Fairness"], answer: "Harassment" },
      ],
    },
  },
};

// ----------------- Controller handlers -----------------

// GET: /api/test/:role/topics
export const getTopics = (req, res) => {
  const { role } = req.params;
  const data = testData[role];
  if (!data) return res.json({ success: false, message: "Role not found", topics: [] });
  res.json({ success: true, topics: Object.keys(data.topics) });
};

// GET: /api/test/:role/:topic
// returns 20 MCQs per topic, each with id, question, options, correctIndex
export const getQuestions = (req, res) => {
  const { role, topic } = req.params;
  const raw = testData[role]?.topics?.[topic];
  if (!raw) return res.json({ success: false, questions: [] });

  const qs = ensure20(raw).map((q) => ({
    id: q.id,
    question: q.question,
    options: q.options,
    correctIndex: typeof q.correctIndex === "number" ? q.correctIndex : q.options.indexOf(q.answer ?? q.options[0]),
  }));

  res.json({ success: true, questions: qs });
};

// POST: /api/test/submit
// body: { role, topic, total, score, answers: [{id, selectedIndex, correctIndex}], userName? }
export const submitQuiz = (req, res) => {
  try {
    const { role, topic, total, score, answers, userName } = req.body;
    if (!role || !topic) return res.status(400).json({ success: false, message: "role and topic required" });

    const results = readResults();
    const record = {
      id: uuidv4(),
      role,
      topic,
      total,
      score,
      answers,
      userName: userName ?? "anonymous",
      timestamp: new Date().toISOString(),
    };
    results.push(record);
    writeResults(results);

    // calculate attempt count for role+topic
    const count = results.filter((r) => r.role === role && r.topic === topic).length;

    res.json({ success: true, record, attemptCount: count });
  } catch (e) {
    console.error(e);
    res.status(500).json({ success: false, message: e.message });
  }
};

// GET: /api/test/stats/:role
// returns attemptsCountByTopic and history per topic (array of {score, total, timestamp, userName})
export const getStats = (req, res) => {
  try {
    const { role } = req.params;
    const results = readResults().filter((r) => r.role.toLowerCase() === (role || "").toLowerCase());
    const attemptsCountByTopic = {};
    const history = {};

    results.forEach((r) => {
      attemptsCountByTopic[r.topic] = (attemptsCountByTopic[r.topic] || 0) + 1;
      history[r.topic] = history[r.topic] || [];
      history[r.topic].push({ score: r.score, total: r.total, timestamp: r.timestamp, userName: r.userName });
    });

    res.json({ success: true, role, attemptsCountByTopic, history });
  } catch (e) {
    console.error(e);
    res.status(500).json({ success: false, message: e.message });
  }
};

// GET: /api/test/leaderboard/:role/:topic?limit=10
// returns top attempts sorted by percent score
export const getLeaderboard = (req, res) => {
  try {
    const { role, topic } = req.params;
    const limit = parseInt(req.query.limit || "10", 10);
    const results = readResults().filter((r) => r.role === role && (!topic || r.topic === topic));

    const list = results
      .map((r) => ({ userName: r.userName, score: r.score, total: r.total, percent: r.total ? Math.round((r.score / r.total) * 100) : 0, timestamp: r.timestamp }))
      .sort((a, b) => b.percent - a.percent)
      .slice(0, limit);

    res.json({ success: true, leaderboard: list });
  } catch (e) {
    console.error(e);
    res.status(500).json({ success: false, message: e.message });
  }
};

// POST: /api/test/certificate
// body: { userName, role, topic, score, total }
// returns a PDF stream download
export const generateCertificate = (req, res) => {
  try {
    const { userName, role, topic, score, total } = req.body;
    // Validate
    if (!userName || !role || !topic) return res.status(400).json({ success: false, message: "userName, role, topic required" });

    // create PDF
    const doc = new PDFDocument({ size: "A4", margin: 50 });
    const filename = `certificate_${userName.replace(/\s+/g, "_")}_${Date.now()}.pdf`;

    res.setHeader("Content-Disposition", `attachment; filename=${filename}`);
    res.setHeader("Content-Type", "application/pdf");

    // If you want to use a background image, check CERT_TEMPLATE_IMG path exists
    if (CERT_TEMPLATE_IMG && fs.existsSync(CERT_TEMPLATE_IMG)) {
      doc.image(CERT_TEMPLATE_IMG, 0, 0, { width: 595 }); // A4 width approx
    }

    // Overlay text
    doc
      .fontSize(28)
      .fillColor("#333")
      .text("Certificate of Completion", { align: "center", underline: true });

    doc.moveDown(1.5);

    doc.fontSize(18).text(`This certificate is awarded to`, { align: "center" });
    doc.moveDown(0.5);

    doc.fontSize(26).fillColor("#111").text(userName, { align: "center", bold: true });
    doc.moveDown(0.5);

    doc.fontSize(16).fillColor("#333").text(`For completing the "${topic}" test in ${role}`, { align: "center" });
    doc.moveDown(0.8);

    doc.fontSize(14).text(`Score: ${score} / ${total} (${total ? Math.round((score / total) * 100) : 0}%)`, { align: "center" });

    doc.moveDown(2);

    doc.fontSize(12).text(`Date: ${new Date().toLocaleDateString()}`, { align: "right" });

    doc.end();
    doc.pipe(res);
  } catch (e) {
    console.error(e);
    res.status(500).json({ success: false, message: e.message });
  }
};
