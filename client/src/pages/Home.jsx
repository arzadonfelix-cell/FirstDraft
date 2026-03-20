import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">
      <div className="hero card">
        <h1>Build a stronger resume for your first internship</h1>
        <p className="hero-text">
          FirstDraft helps first-year university students improve their
          resumes with quick feedback, practical tips, and clear next steps.
        </p>

        <div className="button-row">
          <Link to="/review">
            <button>Get Resume Feedback</button>
          </Link>

          <Link to="/tips">
            <button className="secondary-button">Resume Tips</button>
          </Link>
        </div>
      </div>

      <div className="features-grid">
        <div className="feature-card">
          <h2>Instant Resume Review</h2>
          <p>
            Paste your resume and get structured feedback on strengths,
            improvements, and next steps.
          </p>
        </div>

        <div className="feature-card">
          <h2>Internship Readiness Score</h2>
          <p>
            Get a quick score that helps you understand how strong your resume
            foundation is right now.
          </p>
        </div>

        <div className="feature-card">
          <h2>Built for First-Year Students</h2>
          <p>
            You do not need years of experience. This tool is designed to help
            you make the most of what you already have.
          </p>
        </div>
      </div>

      <div className="how-it-works card">
        <h2>How It Works</h2>

        <div className="steps-grid">
          <div className="step-card">
            <div className="step-number">1</div>
            <h3>Paste Your Resume</h3>
            <p>
              Add your current resume or load a sample to test the tool quickly.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">2</div>
            <h3>Review the Feedback</h3>
            <p>
              Get a score, key strengths, improvement areas, and practical next
              steps.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">3</div>
            <h3>Revise with Confidence</h3>
            <p>
              Use the suggestions to strengthen your resume before applying to
              internships.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;