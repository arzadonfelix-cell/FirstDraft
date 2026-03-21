import { Link } from "react-router-dom";
import logo from "../assets/firstdraft-logo.png";

function Home() {
  return (
    <div className="home-page">
      <section className="hero branded-hero">
        <div className="hero-content">
          <div className="hero-badge">Built for first-year students</div>

          <h1 className="hero-title">
            Build a stronger resume for your first internship
          </h1>

          <p className="hero-text">
            FirstDraft helps university students improve their resumes with quick,
            practical feedback, clearer structure, and better next steps.
          </p>

          <div className="hero-actions">
            <Link to="/review" className="hero-button primary-hero-button">
              Get Resume Feedback
            </Link>
            <Link to="/tips" className="hero-button secondary-hero-button">
              Resume Tips
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-logo-card">
            <img src={logo} alt="FirstDraft logo" className="hero-logo" />
          </div>
        </div>
      </section>

      <section className="features-grid">
        <div className="feature-card feature-card-purple">
          <h2>Instant Resume Review</h2>
          <p>
            Paste your resume and get structured feedback in seconds.
          </p>
        </div>

        <div className="feature-card feature-card-blue">
          <h2>Internship Readiness Score</h2>
          <p>
            Understand how strong your resume foundation is right now.
          </p>
        </div>

        <div className="feature-card feature-card-green">
          <h2>Built for First-Year Students</h2>
          <p>
            You do not need years of experience. This tool helps you present what
            you already have better.
          </p>
        </div>
      </section>

      <section className="how-it-works branded-section">
        <h2>How It Works</h2>

        <div className="steps-grid">
          <div className="step-card">
            <div className="step-number">1</div>
            <h3>Paste Your Resume</h3>
            <p>Add your current resume or load a sample to test the tool quickly.</p>
          </div>

          <div className="step-card">
            <div className="step-number">2</div>
            <h3>Review the Feedback</h3>
            <p>Get a score, key strengths, improvements, and practical next steps.</p>
          </div>

          <div className="step-card">
            <div className="step-number">3</div>
            <h3>Revise with Confidence</h3>
            <p>Use the feedback to improve your resume before internship applications.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;