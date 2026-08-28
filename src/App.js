
import { useState } from "react";
import "./App.css";

function App() {
  const [activeSection, setActiveSection] = useState("home");

  const [assignments, setAssignments] = useState([
    {
      id: 1,
      subject: "Computer Science",
      title: "Data Structures Assignment",
      dueDate: "2026-08-15",
      completed: false,
    },
    {
      id: 2,
      subject: "Mathematics",
      title: "Calculus Chapter 4",
      dueDate: "2026-08-17",
      completed: false,
    },
    {
      id: 3,
      subject: "Database Systems",
      title: "SQL Queries Practice",
      dueDate: "2026-08-19",
      completed: false,
    },
    {
      id: 4,
      subject: "English",
      title: "Academic Writing Essay",
      dueDate: "2026-08-21",
      completed: false,
    },
  ]);

  // AI Quiz state
  const [quizTopic, setQuizTopic] = useState("");
  const [difficulty, setDifficulty] = useState("medium");
  const [numberOfQuestions, setNumberOfQuestions] = useState(5);
  const [quiz, setQuiz] = useState(null);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [loading, setLoading] = useState(false);
  const [quizError, setQuizError] = useState("");

  function toggleAssignment(id) {
    setAssignments(
      assignments.map((assignment) =>
        assignment.id === id
          ? {
              ...assignment,
              completed: !assignment.completed,
            }
          : assignment
      )
    );
  }

  async function generateQuiz() {
    if (!quizTopic.trim()) {
      setQuizError("Please enter a quiz topic.");
      return;
    }

    setLoading(true);
    setQuizError("");
    setQuiz(null);
    setSelectedAnswers({});
    setScore(null);

    try {
      const response = await fetch(
        "http://localhost:5000/api/generate-quiz",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            topic: quizTopic,
            difficulty,
            numberOfQuestions: Number(numberOfQuestions),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Failed to generate quiz."
        );
      }

      setQuiz(data);
    } catch (error) {
      console.error("Quiz generation error:", error);

      setQuizError(
        error.message ||
          "Unable to generate quiz. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  function selectAnswer(questionIndex, answer) {
    setSelectedAnswers((previous) => ({
      ...previous,
      [questionIndex]: answer,
    }));
  }

  function calculateScore() {
    if (!quiz || !quiz.questions) {
      return;
    }

    let correct = 0;

    quiz.questions.forEach((question, index) => {
      if (
        selectedAnswers[index] ===
        question.correctAnswer
      ) {
        correct++;
      }
    });

    setScore(correct);
  }

  function resetQuiz() {
    setQuiz(null);
    setSelectedAnswers({});
    setScore(null);
    setQuizError("");
  }

  return (
    <div className="App">

      {/* Header */}
      <header className="site-header">
        <h1>Nexus University</h1>
        <p>Virtual Classroom & AI Study Assistant</p>
      </header>

      {/* Navigation */}
      <nav
        className="main-navigation"
        aria-label="Main navigation"
      >
        <button
          type="button"
          onClick={() => setActiveSection("home")}
        >
          Home
        </button>

        <button
          type="button"
          onClick={() => setActiveSection("assignments")}
        >
          Assignments
        </button>

        <button
          type="button"
          onClick={() => setActiveSection("schedule")}
        >
          Schedule
        </button>

        <button
          type="button"
          onClick={() => setActiveSection("notes")}
        >
          Notes
        </button>

        <button
          type="button"
          onClick={() => setActiveSection("quiz")}
        >
          AI Quiz Generator
        </button>

        <button
          type="button"
          onClick={() => setActiveSection("classroom")}
        >
          Online Classroom
        </button>
      </nav>

      {/* Main content */}
      <main>

        {/* HOME */}
        {activeSection === "home" && (
          <section className="hero">
            <h2>Welcome to Your Virtual Classroom</h2>

            <p>
              Manage your university assignments, schedule,
              notes, classes, and AI-generated practice quizzes.
            </p>

            <button
              type="button"
              onClick={() => setActiveSection("quiz")}
            >
              Start AI Practice
            </button>
          </section>
        )}

        {/* ASSIGNMENTS */}
        {activeSection === "assignments" && (
          <section
            className="content-section"
            aria-labelledby="assignments-heading"
          >
            <h2 id="assignments-heading">
              My Assignments
            </h2>

            <p>
              Keep track of your university assignments and
              deadlines.
            </p>

            <div className="assignment-list">
              {assignments.map((assignment) => (
                <article
                  className={`assignment-card ${
                    assignment.completed
                      ? "completed"
                      : ""
                  }`}
                  key={assignment.id}
                >
                  <div className="assignment-info">
                    <span className="assignment-subject">
                      {assignment.subject}
                    </span>

                    <h3>{assignment.title}</h3>

                    <p>
                      Due:{" "}
                      <strong>
                        {assignment.dueDate}
                      </strong>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      toggleAssignment(assignment.id)
                    }
                    className="status-button"
                  >
                    {assignment.completed
                      ? "Completed ✓"
                      : "Mark Complete"}
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* SCHEDULE */}
        {activeSection === "schedule" && (
          <section
            className="content-section"
            aria-labelledby="schedule-heading"
          >
            <h2 id="schedule-heading">
              Weekly Schedule
            </h2>

            <p>
              View your weekly university classes and plan
              your study time.
            </p>

            <div className="schedule-wrapper">
              <table className="schedule-table">
                <caption>
                  Nexus University Weekly Class Schedule
                </caption>

                <thead>
                  <tr>
                    <th scope="col">Day</th>
                    <th scope="col">9:00 AM</th>
                    <th scope="col">10:00 AM</th>
                    <th scope="col">11:00 AM</th>
                    <th scope="col">12:00 PM</th>
                    <th scope="col">1:00 PM</th>
                    <th scope="col">2:00 PM</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <th scope="row">Monday</th>
                    <td>Data Structures</td>
                    <td>Mathematics</td>
                    <td>English</td>
                    <td className="break">Lunch</td>
                    <td>Database Systems</td>
                    <td>Study Time</td>
                  </tr>

                  <tr>
                    <th scope="row">Tuesday</th>
                    <td>Computer Networks</td>
                    <td>Data Structures</td>
                    <td>Mathematics</td>
                    <td className="break">Lunch</td>
                    <td>English</td>
                    <td>Study Time</td>
                  </tr>

                  <tr>
                    <th scope="row">Wednesday</th>
                    <td>Database Systems</td>
                    <td>Computer Networks</td>
                    <td>English</td>
                    <td className="break">Lunch</td>
                    <td>Mathematics</td>
                    <td>Project Work</td>
                  </tr>

                  <tr>
                    <th scope="row">Thursday</th>
                    <td>Mathematics</td>
                    <td>Data Structures</td>
                    <td>Database Systems</td>
                    <td className="break">Lunch</td>
                    <td>Computer Networks</td>
                    <td>Study Time</td>
                  </tr>

                  <tr>
                    <th scope="row">Friday</th>
                    <td>English</td>
                    <td>Computer Networks</td>
                    <td>Data Structures</td>
                    <td className="break">Lunch</td>
                    <td>Project Work</td>
                    <td>Free Time</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* NOTES */}
        {activeSection === "notes" && (
          <section
            className="content-section"
            aria-labelledby="notes-heading"
          >
            <h2 id="notes-heading">
              Study Notes
            </h2>

            <p>
              Select a subject to view your study notes.
            </p>

            <div className="notes-grid">

              <article className="note-card">
                <h3>Mathematics</h3>
                <p>
                  Algebra, geometry, trigonometry and
                  calculus notes.
                </p>
                <button type="button">
                  View Notes
                </button>
              </article>

              <article className="note-card">
                <h3>Science</h3>
                <p>
                  Physics, chemistry and biology study notes.
                </p>
                <button type="button">
                  View Notes
                </button>
              </article>

              <article className="note-card">
                <h3>History</h3>
                <p>
                  Important historical events and
                  civilizations.
                </p>
                <button type="button">
                  View Notes
                </button>
              </article>

              <article className="note-card">
                <h3>English</h3>
                <p>
                  Grammar, literature, essays and poetry
                  notes.
                </p>
                <button type="button">
                  View Notes
                </button>
              </article>

              <article className="note-card">
                <h3>Urdu</h3>
                <p>
                  Urdu literature, poetry and language notes.
                </p>
                <button type="button">
                  View Notes
                </button>
              </article>

              <article className="note-card">
                <h3>Social Studies</h3>
                <p>
                  Society, politics, economics and
                  globalization.
                </p>
                <button type="button">
                  View Notes
                </button>
              </article>

            </div>
          </section>
        )}

        {/* AI QUIZ GENERATOR */}
        {activeSection === "quiz" && (
          <section
            className="content-section"
            aria-labelledby="quiz-heading"
          >
            <h2 id="quiz-heading">
              AI Quiz Generator
            </h2>

            <p>
              Generate a personalized practice quiz using AI.
            </p>

            {!quiz && (
              <div className="quiz-generator">

                <div className="quiz-form-group">
                  <label htmlFor="quiz-topic">
                    Quiz Topic
                  </label>

                  <input
                    id="quiz-topic"
                    type="text"
                    value={quizTopic}
                    onChange={(event) =>
                      setQuizTopic(event.target.value)
                    }
                    placeholder="Example: Data Structures"
                  />
                </div>

                <div className="quiz-form-group">
                  <label htmlFor="difficulty">
                    Difficulty
                  </label>

                  <select
                    id="difficulty"
                    value={difficulty}
                    onChange={(event) =>
                      setDifficulty(event.target.value)
                    }
                  >
                    <option value="easy">
                      Easy
                    </option>

                    <option value="medium">
                      Medium
                    </option>

                    <option value="hard">
                      Hard
                    </option>
                  </select>
                </div>

                <div className="quiz-form-group">
                  <label htmlFor="question-count">
                    Number of Questions
                  </label>

                  <select
                    id="question-count"
                    value={numberOfQuestions}
                    onChange={(event) =>
                      setNumberOfQuestions(
                        event.target.value
                      )
                    }
                  >
                    <option value="3">3</option>
                    <option value="5">5</option>
                    <option value="10">10</option>
                  </select>
                </div>

                {quizError && (
                  <p
                    role="alert"
                    className="quiz-error"
                  >
                    {quizError}
                  </p>
                )}

                <button
                  type="button"
                  onClick={generateQuiz}
                  disabled={loading}
                >
                  {loading
                    ? "Generating Quiz..."
                    : "Generate Quiz"}
                </button>

              </div>
            )}

            {quiz && (
              <div className="quiz-results">

                <h3>
                  {quizTopic} Practice Quiz
                </h3>

                {quiz.questions.map(
                  (question, index) => (
                    <article
                      className="quiz-question"
                      key={index}
                    >
                      <h4>
                        {index + 1}.{" "}
                        {question.question}
                      </h4>

                      <div className="quiz-options">
                        {question.options.map(
                          (option, optionIndex) => (
                            <label
                              key={optionIndex}
                              className="quiz-option"
                            >
                              <input
                                type="radio"
                             name={"question-" + index}
                                value={option}
                                checked={
                                  selectedAnswers[index] ===
                                  option
                                }
                                onChange={() =>
                                  selectAnswer(
                                    index,
                                    option
                                  )
                                }
                              />

                              <span>{option}</span>
                            </label>
                          )
                        )}
                      </div>
                    </article>
                  )
                )}

                {score === null ? (
                  <button
                    type="button"
                    onClick={calculateScore}
                  >
                    Submit Quiz
                  </button>
                ) : (
                  <div className="quiz-score">
                    <h3>
                      Your Score: {score} /{" "}
                      {quiz.questions.length}
                    </h3>

                    <p>
                      {score === quiz.questions.length
                        ? "Excellent work! 🎉"
                        : "Good effort! Keep practicing. 💪"}
                    </p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={resetQuiz}
                >
                  Generate Another Quiz
                </button>

              </div>
            )}

          </section>
        )}

        {/* ONLINE CLASSROOM */}
        {activeSection === "classroom" && (
          <section
            className="content-section classroom-section"
            aria-labelledby="classroom-heading"
          >
            <div className="classroom-header">
              <div>
                <p className="section-tag">
                  LIVE LEARNING
                </p>

                <h2 id="classroom-heading">
                  Online Classroom
                </h2>

                <p>
                  Join your virtual classes and continue
                  learning from anywhere.
                </p>
              </div>

              <div className="class-status">
                <span className="status-dot"></span>
                Classes Available
              </div>
            </div>

            <div className="classroom-grid">

              <div className="classroom-info">
                <div className="classroom-icon">
                  🎓
                </div>

                <h3>Ready to learn?</h3>

                <p>
                  Join your live online classes through Zoom
                  and connect with your instructors and
                  classmates.
                </p>

                <div className="class-features">
                  <div>
                    <span>✓</span>
                    Live interactive classes
                  </div>

                  <div>
                    <span>✓</span>
                    Connect with instructors
                  </div>

                  <div>
                    <span>✓</span>
                    Learn from anywhere
                  </div>
                </div>
              </div>

              <div className="meeting-card">

                <div className="meeting-card-header">
                  <div className="zoom-icon">
                    Z
                  </div>

                  <div>
                    <h3>Join Your Class</h3>

                    <p>
                      Access your Zoom classroom and join
                      your scheduled meeting.
                    </p>
                  </div>
                </div>

                <div className="zoom-info">
                  <h4>
                    Virtual Learning with Zoom
                  </h4>

                  <p>
                    Click the button below to open Zoom and
                    join your scheduled online class.
                  </p>
                </div>

                <a
                  href="https://zoom.us/join"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="join-meeting-button"
                >
                  Open Zoom Classroom →
                </a>

                <p className="security-text">
                  🔒 You will be redirected to Zoom securely.
                </p>

              </div>
            </div>
          </section>
        )}

      </main>

      {/* Footer */}
      <footer>
        <p>
          Nexus University | AI-powered study platform
        </p>
      </footer>

    </div>
  );
}

export default App;