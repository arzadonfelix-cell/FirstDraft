import { useState } from "react";
import { Link } from "react-router-dom";

function Review() {
  const [resumeText, setResumeText] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState("");
  const [isDragging, setIsDragging] = useState(false);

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

  async function handleSubmit(textOverride) {
    setError("");
    setFeedback(null);
    setCopied(false);

    const textToAnalyze =
      typeof textOverride === "string" ? textOverride : resumeText;

    if (!textToAnalyze.trim()) {
      setError("Please paste your resume or upload a PDF before analyzing.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/review-resume", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ resumeText: textToAnalyze }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setFeedback(data);
      setTimeout(() => {
  document.querySelector(".results-panel")?.scrollIntoView({
    behavior: "smooth",
  });
}, 100);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  }

  async function processPdfFile(file) {
    if (!file) return;

    if (file.type !== "application/pdf") {
      setError("Please upload a PDF file.");
      setUploadedFileName("");
      return;
    }

    setError("");
    setFeedback(null);
    setCopied(false);
    setUploadedFileName(file.name);
    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.append("resume", file);

      const response = await fetch("http://localhost:5000/api/upload-resume", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to upload PDF.");
      }

      const extractedText = data.text || "";
      setResumeText(extractedText);

      if (extractedText.trim()) {
        await handleSubmit(extractedText);
      } else {
        setError("Could not extract text from the uploaded PDF.");
      }
    } catch (err) {
      setError(err.message || "Failed to upload PDF.");
      setUploadedFileName("");
    } finally {
      setIsLoading(false);
    }
  }

  function handlePdfUpload(event) {
    const file = event.target.files[0];
    processPdfFile(file);
  }

  function handleDragOver(event) {
    event.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave(event) {
    event.preventDefault();
    setIsDragging(false);
  }

  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);

    const file = event.dataTransfer.files[0];
    processPdfFile(file);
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
    setUploadedFileName("");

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
            Paste your resume below, test with a sample, or upload a PDF for
            feedback.
          </p>
        </div>
      </div>

      <div className="review-layout">
        <section className="review-panel input-panel">
          <div className="panel-top">
            <h2>Your Resume</h2>
            <p className="panel-text">
              Paste plain text, load a sample, or upload a PDF.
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

          <div
            className={`upload-section drag-upload-zone ${
              isDragging ? "drag-active" : ""
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <label htmlFor="pdf-upload" className="upload-zone-label">
              <div className="upload-icon">📄</div>
              <h3>Upload Resume PDF</h3>
              <p>Drag and drop your PDF here, or click to browse.</p>
              <span className="upload-zone-button">Choose PDF</span>
            </label>

            <input
              id="pdf-upload"
              type="file"
              accept=".pdf"
              onChange={handlePdfUpload}
              className="hidden-file-input"
            />

            {uploadedFileName && (
              <p className="upload-success">
  ✅ Resume uploaded — Successfully Analyzed
</p>
            )}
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
            <button
              onClick={() => handleSubmit()}
              disabled={isLoading || !resumeText.trim()}
              type="button"
            >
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
              <p>Paste text or upload a PDF, then click Analyze Resume.</p>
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
                  {feedback.mode === "ai"
                    ? "AI Review Mode"
                    : "Mock Review Mode"}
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

              <div className="improved-feedback-grid">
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