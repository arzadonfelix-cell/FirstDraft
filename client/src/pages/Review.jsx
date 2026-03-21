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
      setError(err.message || "Something went wrong.");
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

  const wordCount = resumeText.trim()
    ? resumeText.trim().split(/\s+/).length
    : 0;

  return (
    <div className="review-page">
      <Link to="/" className="back-link">
        ← Back to Home
      </Link>

      <div className="review-header">
        <div>
          <h1>Resume Review</h1>
          <p className="review-subtext">
            Paste your resume below, test with a sample, and get structured
            feedback on strengths, gaps, and next steps.
          </p>
        </div>
      </div>

      <div className="review-layout">
        <section className="review-panel input-panel">
          <div className="panel-top">
            <h2>Your Resume</h2>
            <p className="panel-text">
              
            </p>
          </div>

          <div className="sample-row">
            <button
              className="secondary-button"
              onClick={() => loadSample("weak")}
              type="button"
            >
              Load Weak Sample
            </button>
            <button
              className="secondary-button"
              onClick={() => loadSample("decent")}
              type="button"
            >
              Load Decent Sample
            </button>
            <button
              className="secondary-button"
              onClick={() => loadSample("strong")}
              type="button"
            >
              Load Strong Sample
            </button>
          </div>

          <textarea
            placeholder="Paste your resume here..."
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
          />

          <div className="textarea-meta">
            <span>{wordCount} words</span>
            <span>{resumeText.length} characters</span>
          </div>

          <div className="button-row">
            <button onClick={handleSubmit} disabled={isLoading} type="button">
              {isLoading ? "Analyzing..." : "Analyze Resume"}
            </button>

            {feedback && (
              <button
                className="secondary-button"
                onClick={handleCopyFeedback}
                type="button"
              >
                {copied ? "Copied!" : "Copy Feedback"}
              </button>
            )}
          </div>

          {error && <p className="error-text">{error}</p>}

          <p className="disclaimer">
            This feedback is meant to guide improvement and may miss context.
            Review suggestions critically before applying them.
          </p>
        </section>

        <section className="review-panel results-panel">
          {!feedback && !isLoading && !error && (
            <div className="empty-state">
              <h2>No analysis yet</h2>
<p>Paste text and click Analyze Resume.</p>
            </div>
          )}

          {isLoading && (
            <div className="loading-state">
              <div className="loading-spinner"></div>
              <h2>Analyzing your resume...</h2>
              <p>
                Checking structure, content coverage, and overall presentation.
              </p>
            </div>
          )}

          {feedback && !isLoading && (
            <div className="feedback-wrapper">
              <div className="results-topbar">
                <div className="mode-badge">
                  {feedback.mode === "ai" ? "AI Review Mode" : "Mock Review Mode"}
                </div>
              </div>

              <div className="score-box premium-score-box">
                <div>
                  <h2>Resume Readiness Score</h2>
                  <p className="score-label">{feedback.scoreLabel}</p>
                </div>
                <p className="score-number">{feedback.score}/10</p>
              </div>

              <div className="overall-box">
                <h2>Overall Impression</h2>
                <p>{feedback.overallImpression}</p>
              </div>

              <div className="feedback-grid improved-feedback-grid">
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

  <div className="feedback-section nextsteps-section nextsteps-wide">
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
        </section>
      </div>
    </div>
  );
}

export default Review;