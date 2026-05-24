import { useEffect, useState } from "react";

function Interview({ role, token, logout }) {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(true);

  // ✅ FETCH QUESTIONS
  useEffect(() => {
    fetch(`http://127.0.0.1:5000/api/interview/start?role=${role}`, {
      headers: {
        Authorization: "Bearer " + token
      }
    })
      .then((res) => res.json())
      .then((data) => {
        setQuestions(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [role, token]);

  const currentQuestion = questions[current];

  // ✅ HANDLE ANSWER
  const handleAnswerChange = (value) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion]: value
    }));
  };

  // ✅ SUBMIT ANSWER
  const submitAnswer = async () => {
    const answer = answers[currentQuestion] || "";

    try {
      const res = await fetch(
        `http://127.0.0.1:5000/api/interview/answer?question=${encodeURIComponent(
          currentQuestion
        )}&answer=${encodeURIComponent(answer)}`,
        {
          method: "POST",
          headers: {
            Authorization: "Bearer " + token
          }
        }
      );

      const data = await res.text();
      setFeedback(data);
    } catch {
      setFeedback("Error evaluating answer");
    }
  };

  // ✅ NAVIGATION
  const nextQuestion = () => {
    setFeedback("");
    setCurrent((prev) => Math.min(prev + 1, questions.length - 1));
  };

  const prevQuestion = () => {
    setFeedback("");
    setCurrent((prev) => Math.max(prev - 1, 0));
  };

  if (loading) {
    return <p style={styles.loading}>Loading questions...</p>;
  }

  return (
    <div style={styles.container}>
      
      {/* HEADER */}
      <div style={styles.header}>
        <h2>Mock Interview - {role}</h2>
        <button style={styles.logout} onClick={logout}>
          Logout
        </button>
      </div>

      {/* PROGRESS */}
      <p style={styles.progress}>
        Question {current + 1} / {questions.length}
      </p>

      {/* QUESTION CARD */}
      <div style={styles.card}>
        <p style={styles.question}>{currentQuestion}</p>

        <textarea
          style={styles.textarea}
          placeholder="Type your answer..."
          value={answers[currentQuestion] || ""}
          onChange={(e) => handleAnswerChange(e.target.value)}
        />

        <button style={styles.submit} onClick={submitAnswer}>
          Submit Answer
        </button>

        {feedback && <p style={styles.feedback}>{feedback}</p>}
      </div>

      {/* NAVIGATION BUTTONS */}
      <div style={styles.nav}>
        <button
          style={styles.navBtn}
          onClick={prevQuestion}
          disabled={current === 0}
        >
          Previous
        </button>

        <button
          style={styles.navBtn}
          onClick={nextQuestion}
          disabled={current === questions.length - 1}
        >
          Next
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    background: "#0f172a",
    minHeight: "100vh",
    color: "white"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  logout: {
    background: "#ef4444",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    color: "white",
    cursor: "pointer"
  },
  progress: {
    textAlign: "center",
    margin: "15px 0",
    color: "#94a3b8"
  },
  card: {
    background: "#1e293b",
    padding: "25px",
    borderRadius: "12px",
    maxWidth: "600px",
    margin: "auto"
  },
  question: {
    marginBottom: "15px",
    fontSize: "18px"
  },
  textarea: {
    width: "100%",
    height: "120px",
    padding: "10px",
    borderRadius: "6px",
    border: "none",
    marginBottom: "10px"
  },
  submit: {
    background: "#3b82f6",
    border: "none",
    padding: "10px",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer",
    width: "100%"
  },
  feedback: {
    marginTop: "10px",
    color: "#22c55e"
  },
  nav: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "20px",
    maxWidth: "600px",
    marginInline: "auto"
  },
  navBtn: {
    padding: "10px 20px",
    borderRadius: "6px",
    border: "none",
    background: "#334155",
    color: "white",
    cursor: "pointer"
  },
  loading: {
    textAlign: "center",
    marginTop: "50px",
    color: "white"
  }
};

export default Interview;