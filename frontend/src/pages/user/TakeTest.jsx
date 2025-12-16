// src/components/TakeTest.jsx
import { useEffect, useState, useRef } from "react";
import axios from "axios";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const API_BASE = "http://localhost:4000/api/test";
const motivationalQuotes = [
  "Small progress every day adds up to big results.",
  "Mistakes are proof you are trying — keep going!",
  "Practice beats talent when talent doesn't practice.",
  "Focus on progress, not perfection.",
  "You are closer than you think.",
];

export default function TakeTest() {
  const roles = [
    "Full Stack Developer",
    "Software Engineer",
    "Data Scientist",
    "UI/UX Designer",
    "HR Manager",
  ];

  const [selectedRole, setSelectedRole] = useState("");
  const [topics, setTopics] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState("");
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({}); // index -> selected option index
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [attemptCount, setAttemptCount] = useState(0);
  const [recentHistory, setRecentHistory] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [userName, setUserName] = useState("");
  const [timerSeconds, setTimerSeconds] = useState(600); // 10 min default overall
  const timerRef = useRef(null);
  const [running, setRunning] = useState(false);

  // fetch topics for role
  const fetchTopics = async () => {
    if (!selectedRole) return alert("Select role");
    try {
      const res = await axios.get(`${API_BASE}/${encodeURIComponent(selectedRole)}/topics`);
      if (res.data.success) setTopics(res.data.topics || []);
    } catch (e) {
      console.error(e);
      alert("Failed to load topics");
    }
  };

  // fetch questions (ensures 20)
  const fetchQuestions = async () => {
    if (!selectedRole || !selectedTopic) return alert("Select both role and topic");
    try {
      const res = await axios.get(`${API_BASE}/${encodeURIComponent(selectedRole)}/${encodeURIComponent(selectedTopic)}`);
      if (res.data.success) {
        let qs = res.data.questions || [];
        // ensure 20 (backend already ensures but safety)
        if (qs.length < 20) {
          const copy = [...qs];
          let i = 0;
          while (copy.length < 20) {
            if (qs.length === 0) {
              copy.push({
                id: `auto_${copy.length}`,
                question: `Placeholder ${copy.length + 1}`,
                options: ["A","B","C","D"],
                correctIndex: 0
              });
            } else {
              const base = qs[i % qs.length];
              copy.push({
                id: `${base.id}_${copy.length}`,
                question: base.question,
                options: base.options,
                correctIndex: base.correctIndex
              });
            }
            i++;
          }
          qs = copy.slice(0,20);
        } else qs = qs.slice(0,20);

        setQuestions(qs);
        setAnswers({});
        setSubmitted(false);
        setScore(0);
        // reset timer
        setTimerSeconds(600);
        setRunning(false);
        await fetchStats(); // update attempts & history
        await fetchLeaderboard();
      } else {
        alert("No questions found");
      }
    } catch (e) {
      console.error(e);
      alert("Failed to load questions");
    }
  };

  const fetchStats = async () => {
    if (!selectedRole) return;
    try {
      const res = await axios.get(`${API_BASE}/stats/${encodeURIComponent(selectedRole)}`);
      if (res.data.success) {
        const count = res.data.attemptsCountByTopic?.[selectedTopic] ?? 0;
        setAttemptCount(count);
        const hist = res.data.history?.[selectedTopic] ?? [];
        const recent = hist.slice(-10).map(h => ({ scorePercent: h.total ? Math.round((h.score/h.total)*100) : 0, timestamp: h.timestamp }));
        setRecentHistory(recent);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const fetchLeaderboard = async () => {
    if (!selectedRole) return;
    try {
      const res = await axios.get(`${API_BASE}/leaderboard/${encodeURIComponent(selectedRole)}/${encodeURIComponent(selectedTopic)}`);
      if (res.data.success) setLeaderboard(res.data.leaderboard || []);
    } catch (e) {
      console.error(e);
    }
  };

  const handleSelect = (qIndex, optIndex) => {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [qIndex]: optIndex }));
  };

  // Timer controls
  useEffect(() => {
    if (running) {
      timerRef.current = setInterval(() => {
        setTimerSeconds(s => {
          if (s <= 1) {
            clearInterval(timerRef.current);
            setRunning(false);
            handleAutoSubmit(); // auto submit when time's up
            return 0;
          }
          return s - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  const startTimer = () => {
    setRunning(true);
  };
  const pauseTimer = () => {
    setRunning(false);
    clearInterval(timerRef.current);
  };
  const handleAutoSubmit = () => {
    if (!submitted) submitTest(true); // auto flag
  };

  // Submit test: compute score, save to backend, update UI
  const submitTest = async (auto = false) => {
    if (questions.length === 0) return;
    let correct = 0;
    const answersPayload = [];

    questions.forEach((q, i) => {
      const sel = answers[i];
      const correctIndex = typeof q.correctIndex === "number" ? q.correctIndex : q.options.indexOf(q.answer);
      if (typeof sel === "number" && sel === correctIndex) correct++;
      answersPayload.push({ id: q.id ?? `q${i}`, selectedIndex: typeof sel === "number" ? sel : null, correctIndex });
    });

    setScore(correct);
    setSubmitted(true);
    setRunning(false);
    clearInterval(timerRef.current);

    // Save result to backend
    try {
      const payload = { role: selectedRole, topic: selectedTopic, total: questions.length, score: correct, answers: answersPayload, userName: userName || "anonymous" };
      const res = await axios.post(`${API_BASE}/submit`, payload);
      if (res.data?.success) {
        setAttemptCount(res.data.attemptCount ?? attemptCount + 1);
        // refresh stats and leaderboard
        await fetchStats();
        await fetchLeaderboard();
      } else {
        console.warn("Submit returned not success", res.data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Certificate download (requests server to generate PDF)
  const downloadCertificate = async () => {
    if (!userName) return alert("Please enter your name to generate certificate");
    try {
      const res = await axios.post(`${API_BASE}/certificate`, { userName, role: selectedRole, topic: selectedTopic, score, total: questions.length }, { responseType: "blob" });
      // create download link
      const url = window.URL.createObjectURL(new Blob([res.data], { type: "application/pdf" }));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `certificate_${userName.replace(/\s+/g, "_")}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (e) {
      console.error(e);
      alert("Failed to generate certificate");
    }
  };

  // Chart data
  const barData = {
    labels: recentHistory.map((_, i) => `#${i + 1}`),
    datasets: [{ label: "% Score", data: recentHistory.map(r => r.scorePercent), backgroundColor: "rgba(122,91,255,0.85)" }],
  };

  // Helper to format time
  const formatTime = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, "0");
    const s = (secs % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div className="p-6 max-w-6xl mx-auto font-sans">
      <h1 className="text-3xl font-bold text-center text-purple-700 mb-6">🚀 Skill Assessment Test</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <select className="p-3 border rounded" value={selectedRole} onChange={(e) => { setSelectedRole(e.target.value); setTopics([]); setSelectedTopic(""); }}>
          <option value="">Select Role</option>
          {roles.map(r => <option key={r} value={r}>{r}</option>)}
        </select>

        <button className="bg-indigo-600 text-white px-4 py-2 rounded" onClick={fetchTopics} disabled={!selectedRole}>
          Load Topics
        </button>

        <input className="p-3 border rounded" placeholder="Your name (for leaderboard / certificate)" value={userName} onChange={(e) => setUserName(e.target.value)} />
      </div>

      {topics.length > 0 && (
        <div className="mb-4">
          <h2 className="font-semibold">📌 Topics</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-2">
            {topics.map(t => (
              <button key={t} onClick={() => { setSelectedTopic(t); setQuestions([]); setAnswers({}); setSubmitted(false); }} className={`p-3 rounded border ${selectedTopic === t ? "bg-purple-50 border-purple-500" : "bg-white"}`}>
                <div className="font-medium">{t}</div>
                <div className="text-xs text-gray-500">Attempts: {(attemptCount && selectedTopic===t) ? attemptCount : ""}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {selectedTopic && (
        <div className="mb-4 flex gap-3 items-center">
          <button className="bg-green-600 text-white px-4 py-2 rounded" onClick={fetchQuestions}>Start Test (20 MCQ)</button>

          <div className="ml-auto flex items-center gap-3">
            <div className="p-2 border rounded">
              <strong>Timer:</strong> <span className="ml-2">{formatTime(timerSeconds)}</span>
            </div>
            {!running ? <button onClick={startTimer} className="px-3 py-1 bg-blue-500 text-white rounded">Start</button> :
              <button onClick={pauseTimer} className="px-3 py-1 bg-yellow-400 rounded">Pause</button>}
            <button onClick={() => { setTimerSeconds(600); setRunning(false); }} className="px-3 py-1 border rounded">Reset</button>
          </div>
        </div>
      )}

      {/* Questions */}
      {questions.length > 0 && (
        <div className="space-y-4 max-h-[60vh] overflow-auto pr-4 mb-4">
          {questions.map((q, i) => {
            const sel = answers[i];
            const correctIndex = typeof q.correctIndex === "number" ? q.correctIndex : q.options.indexOf(q.answer);
            return (
              <div key={q.id ?? i} className="p-4 rounded border bg-white">
                <div className="mb-2 font-medium">{i + 1}. {q.question}</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {q.options.map((opt, oi) => {
                    let cls = "p-2 rounded flex items-center gap-3 cursor-pointer";
                    if (submitted) {
                      if (oi === correctIndex) cls += " bg-green-50 border border-green-200";
                      else if (sel === oi && oi !== correctIndex) cls += " bg-red-50 border border-red-200";
                    } else {
                      cls += " hover:bg-gray-50";
                    }
                    return (
                      <label key={oi} className={cls}>
                        <input type="radio" name={`q-${i}`} checked={sel === oi} disabled={submitted} onChange={() => handleSelect(i, oi)} />
                        <span>{opt}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Actions */}
      {questions.length > 0 && (
        <div className="flex gap-3 items-center mb-6">
          {!submitted ? (
            <button onClick={() => submitTest(false)} className="bg-blue-600 text-white px-4 py-2 rounded">Submit</button>
          ) : (
            <div className="p-3 bg-yellow-100 rounded">
              <div className="text-xl font-bold">Score: {score} / {questions.length}</div>
              <div className="text-sm text-gray-700">Attempts for this topic: {attemptCount}</div>
              <div className="italic text-indigo-700 mt-2">{motivationalQuotes[Math.floor(Math.random()*motivationalQuotes.length)]}</div>
            </div>
          )}

          <button onClick={() => { setQuestions([]); setSelectedTopic(""); setAnswers({}); setSubmitted(false); setScore(0); }} className="border px-3 py-2 rounded">Close</button>

          {submitted && score > 18 && (
            <button
              onClick={downloadCertificate}
              className="bg-purple-600 text-white px-3 py-2 rounded"
            >
              Download Certificate
            </button>
          )}
        </div>
      )}

      {/* Progress Chart */}
      {recentHistory.length > 0 && (
        <div className="mb-6 bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Recent Attempts — % Score</h3>
          <Bar data={{
            labels: recentHistory.map((r, i) => `#${i+1}`),
            datasets: [{ label: "% Score", data: recentHistory.map(r => r.scorePercent), backgroundColor: "rgba(122,91,255,0.8)" }]
          }} />
        </div>
      )}

      {/* Leaderboard */}
      <div className="mb-6 bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-2">Leaderboard — Top results</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          {leaderboard.length === 0 ? <div className="text-gray-500">No leaderboard data yet</div> : leaderboard.map((l, i) => (
            <div key={i} className="p-3 border rounded">
              <div className="font-semibold">{i+1}. {l.userName}</div>
              <div className="text-sm text-gray-600">Score: {l.score} / {l.total} ({l.percent}%)</div>
              <div className="text-xs text-gray-400">{new Date(l.timestamp).toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Show each question's correct/wrong after submit */}
      {submitted && (
        <div className="mb-12">
          <h3 className="font-semibold mb-2">Detailed Results</h3>
          <div className="space-y-3">
            {questions.map((q, i) => {
              const sel = answers[i];
              const correctIndex = typeof q.correctIndex === "number" ? q.correctIndex : q.options.indexOf(q.answer);
              return (
                <div key={i} className="p-3 border rounded">
                  <div className="font-medium">{i+1}. {q.question}</div>
                  <div className="mt-1">Your Answer: <span className={sel === correctIndex ? "text-green-600 font-semibold" : "text-red-600 font-semibold"}>{sel != null ? q.options[sel] : "Not answered"}</span></div>
                  <div>Correct Answer: <span className="text-green-700 font-semibold">{q.options[correctIndex]}</span></div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
