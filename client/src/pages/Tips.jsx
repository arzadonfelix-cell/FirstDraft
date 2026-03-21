import { Link } from "react-router-dom";

function Tips() {
  return (
    <div className="tips-page">
      <Link to="/" className="back-link">
        ← Back to Home
      </Link>

      <div className="tips-card tips-card-accent">
        <h1>Resume Tips for First-Year Students</h1>
        <p>
          You do not need a perfect resume to apply for internships. You need a
          clear, honest, well-structured one that shows potential.
        </p>
      </div>

      <div className="tips-card tips-card-blue">
        <h2>What to Include</h2>
        <ul>
          <li>Education with your degree, school, and expected graduation year</li>
          <li>Work experience, even if it is part-time or customer service</li>
          <li>Projects that show initiative, technical skill, or problem-solving</li>
          <li>Skills section with relevant tools, software, or programming languages</li>
          <li>Leadership, volunteering, or student involvement if relevant</li>
        </ul>
      </div>

      <div className="tips-card tips-card-red">
        <h2>Common Mistakes</h2>
        <ul>
          <li>Being too vague in bullet points</li>
          <li>Listing responsibilities instead of accomplishments</li>
          <li>Leaving out projects because they were not “official” enough</li>
          <li>Using weak phrases like “helped with” too often</li>
          <li>Making the resume too long or cluttered</li>
        </ul>
      </div>

      <div className="tips-card tips-card-green">
        <h2>Better Action Verbs</h2>
        <p>Try using stronger words like these:</p>
        <div className="verbs-grid">
          <span>Led</span>
          <span>Built</span>
          <span>Designed</span>
          <span>Improved</span>
          <span>Analyzed</span>
          <span>Created</span>
          <span>Organized</span>
          <span>Managed</span>
          <span>Developed</span>
          <span>Coordinated</span>
          <span>Tested</span>
          <span>Implemented</span>
        </div>
      </div>

      <div className="tips-card tips-card-purple">
        <h2>Quick Advice</h2>
        <ul>
          <li>Keep it to one page</li>
          <li>Use clean formatting and consistent spacing</li>
          <li>Tailor your resume slightly for each role</li>
          <li>Add numbers when possible to show impact</li>
          <li>Proofread like your interview depends on it, because it kind of does</li>
        </ul>
      </div>
    </div>
  );
}

export default Tips;