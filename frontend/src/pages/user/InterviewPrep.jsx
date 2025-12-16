import { useState } from "react";
import "./InterviewPrep.css";

const InterviewPrep = () => {
  const [role, setRole] = useState("");
  const [questions, setQuestions] = useState([]);
  const [activeIndex, setActiveIndex] = useState(null);

  const fetchQuestions = async () => {
    if (!role) return alert("Please enter job role");

    try {
      const res = await fetch(
        `http://localhost:4000/api/interview/questions/${encodeURIComponent(role)}`
      );
      const data = await res.json();

      if (data.success) {
        setQuestions(data.questions);
        setActiveIndex(null);
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong! Try again later.");
    }
  };

  const toggleAnswer = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <div className="prep-container">
      <h2 className="prep-title">🚀 Interview Preparation</h2>

      <div className="prep-input-box">
        <input
          type="text"
          placeholder="🔎 Enter job role (e.g., Software Engineer)"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />
        <button onClick={fetchQuestions}>✨ Get Notes</button>
      </div>

      {questions.length > 0 && (
        <div className="prep-questions">
          <h3>
            ⭐ Notes for <span>{role}</span>:
          </h3>

          <ul>
            {questions.map((item, index) => (
              <li
                key={index}
                onClick={() => toggleAnswer(index)}
                className="prep-item"
              >
                💡 <strong>{item.topic}</strong>

                {activeIndex === index && (
                  <pre className="prep-notes">
                    {item.notes}
                  </pre>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default InterviewPrep;
