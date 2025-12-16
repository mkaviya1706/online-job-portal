import React, { useState, useRef } from "react";

const questions = [
  "Tell me about yourself.",
  "Why do you want to work in this role?",
  "What are your strengths and weaknesses?",
  "Where do you see yourself in 5 years?",
  "Describe a challenging situation you handled."
];

const MockInterview = () => {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const recognitionRef = useRef(null);

  // 🎤 Start Recording
  const startRecording = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech Recognition not supported in this browser.");
      return;
    }

    recognitionRef.current = new SpeechRecognition();
    recognitionRef.current.continuous = true;
    recognitionRef.current.interimResults = true;

    recognitionRef.current.onresult = (event) => {
      let text = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        text += event.results[i][0].transcript;
      }
      setTranscript(text);
    };

    recognitionRef.current.start();
    setIsRecording(true);
  };

  // 🛑 Stop Recording
  const stopRecording = () => {
    recognitionRef.current.stop();
    setIsRecording(false);

    // Save answer
    const newAnswers = [...answers];
    newAnswers[currentQ] = transcript;
    setAnswers(newAnswers);
    setTranscript("");
  };

  // ⏭️ Next Question
  const nextQuestion = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      alert("Interview Finished ✅");
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">🎤 AI Mock Interview</h1>

      <div className="p-4 border rounded bg-gray-50 mb-4">
        <p className="font-semibold">
          Question {currentQ + 1}: {questions[currentQ]}
        </p>
      </div>

      {/* Recording UI */}
      <div className="flex gap-4 mb-4">
        {!isRecording ? (
          <button
            onClick={startRecording}
            className="px-4 py-2 bg-green-600 text-white rounded"
          >
            Start Recording
          </button>
        ) : (
          <button
            onClick={stopRecording}
            className="px-4 py-2 bg-red-600 text-white rounded"
          >
            Stop Recording
          </button>
        )}

        <button
          onClick={nextQuestion}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Next Question
        </button>
      </div>

      {/* Live transcript */}
      {isRecording && (
        <div className="p-3 border rounded bg-white mb-4">
          <p className="text-gray-600">🎙️ Listening...</p>
          <p className="font-medium">{transcript}</p>
        </div>
      )}

      {/* Show Answers */}
      {answers.length > 0 && (
        <div className="mt-6">
          <h2 className="text-xl font-bold mb-2">📑 Your Answers</h2>
          {answers.map((ans, i) => (
            <div key={i} className="mb-2 p-2 border rounded bg-gray-100">
              <p className="font-semibold">Q{i + 1}: {questions[i]}</p>
              <p className="text-gray-700">👉 {ans || "No answer recorded"}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MockInterview;
