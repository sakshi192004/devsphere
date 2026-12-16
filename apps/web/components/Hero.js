import DashboardPreview from "./DashboardPreview";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-badge">
        <span className="badge-dot"></span>
        THE FUTURE OF TEAM PRODUCTIVITY
      </div>

      <h1>
        Your Team.
        <br />
        Your Projects.
        <br />
        <span>One Powerful Workspace.</span>
      </h1>

      <p className="hero-description">
        Plan projects, manage tasks, collaborate with your team,
        and turn great ideas into reality. Everything your team
        needs, all in one place.
      </p>

      <div className="hero-buttons">
        <a href="#features" className="primary-button">
          Explore DevSphere <span>→</span>
        </a>

        <a href="#about" className="secondary-button">
          Discover More
        </a>
      </div>

      <p className="hero-note">
        Built for developers. Designed for collaboration.
      </p>

      <DashboardPreview />
    </section>
  );
}