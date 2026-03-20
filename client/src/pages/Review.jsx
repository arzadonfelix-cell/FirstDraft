import { useState } from "react";
import { Link } from "react-router-dom";

function Review() {
  const [resumeText, setResumeText] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const weakSample = `John Doe
McGill University
Worked at store
Good at teamwork`;

  const decentSample = `John Doe
Email: john@example.com

Education
McGill University
Bachelor of Chemical Engineering

Experience
Retail Associate
- Helped customers with purchases
- Managed transactions and organized shelves

Skills
Excel, Python, teamwork`;

  const strongSample = `John Doe
Email: john@example.com
LinkedIn: linkedin.com/in/johndoe

Education
McGill University
Bachelor of Chemical Engineering

Experience
Retail Associate
- Assisted 50+ customers per shift with purchases and product questions
- Processed cash and card transactions accurately in a fast-paced environment
- Helped reorganize store inventory to improve shelf restocking speed

Projects
Personal Resume Builder Website
- Built a React-based resume feedback website for first-year university students
- Designed a simple review flow with frontend form handling and backend API integration

Skills
Python, React, JavaScript, Excel, teamwork, communication`;

  async function handleSubmit() {
    setError("");
    setFeedback(null);
    setCopied(false);

    if (!resumeText.trim()) {
      setError("Please paste your resume before analyzing.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/review-resume", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ resumeText }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setFeedback(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleCopyFeedback() {
    if (!feedback) return;

    const textToCopy = `
Overall Impression:
${feedback.overallImpression}

Strengths:
${feedback.strengths.map((item) => `- ${item}`).join("\n")}

Improvements:
${feedback.improvements.map((item) => `- ${item}`).join("\n")}

Next Steps:
${feedback.nextSteps.map((item) => `- ${item}`).join("\n")}
    `.trim();

    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (err) {
      setError("Could not copy feedback.");
    }
  }

  function loadSample(type) {
    setFeedback(null);
    setError("");
    setCopied(false);

    if (type === "weak") {
      setResumeText(weakSample);
    } else if (type === "decent") {
      setResumeText(decentSample);
    } else if (type === "strong") {
      setResumeText(strongSample);
    }
  }

  return (
    <div className="card">
      <Link to="/" className="back-link">
        ← Back to Home
      </Link>

      <h1>Resume Review</h1>
      <p>Paste your resume below or load a sample to test the tool.</p>

      <div className="sample-row">
        <button className="secondary-button" onClick={() => loadSample("weak")}>
          Weak Resume
        </button>
        <button className="secondary-button" onClick={() => loadSample("decent")}>
          Decent Resume
        </button>
        <button className="secondary-button" onClick={() => loadSample("strong")}>
          Strong Resume
        </button>
      </div>

      <textarea
        placeholder="Paste your resume here..."
        value={resumeText}
        onChange={(e) => setResumeText(e.target.value)}
      />

      <div className="button-row">
        <button onClick={handleSubmit} disabled={isLoading}>
          {isLoading ? "Analyzing..." : "Analyze Resume"}
        </button>

        {feedback && (
          <button className="secondary-button" onClick={handleCopyFeedback}>
            {copied ? "Copied!" : "Copy Feedback"}
          </button>
        )}
      </div>

      {error && <p className="error-text">{error}</p>}

{feedback && (
  <div className="feedback-wrapper">
    <div className="mode-badge">
      {feedback.mode === "ai" ? "AI Review Mode" : "Mock Review Mode"}
    </div>
{feedback && (
  <p className="disclaimer">
    This feedback is meant to guide improvement and may miss context. Always
    review suggestions critically before applying them.
  </p>
)}
    <div className="score-box">
      <h2>Resume Readiness Score</h2>
      <p className="score-number">{feedback.score}/10</p>
      <p className="score-label">{feedback.scoreLabel}</p>
    </div>

    <div className="overall-box">
            <h2>Overall Impression</h2>
            <p>{feedback.overallImpression}</p>
          </div>

          <div className="feedback-grid">
            <div className="feedback-section strengths-section">
              <h3>Strengths</h3>
              <ul>
                {feedback.strengths.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="feedback-section improvements-section">
              <h3>Improvements</h3>
              <ul>
                {feedback.improvements.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="feedback-section nextsteps-section">
              <h3>Next Steps</h3>
              <ul>
                {feedback.nextSteps.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Review;