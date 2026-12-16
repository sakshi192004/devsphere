const features = [
  {
    icon: "📁",
    title: "Project Management",
    description:
      "Organize projects, manage deadlines, and keep your entire team aligned.",
  },
  {
    icon: "✓",
    title: "Smart Task Management",
    description:
      "Create tasks, assign responsibilities, and track progress effortlessly.",
  },
  {
    icon: "⌘",
    title: "Team Collaboration",
    description:
      "Bring your team together with seamless communication and collaboration.",
  },
  {
    icon: "✦",
    title: "AI-Powered Assistant",
    description:
      "Make smarter decisions and automate repetitive work with AI assistance.",
  },
  {
    icon: "◷",
    title: "Real-Time Updates",
    description:
      "Stay updated with live notifications and instant project changes.",
  },
  {
    icon: "▤",
    title: "Productivity Analytics",
    description:
      "Understand your team's performance through meaningful insights.",
  },
];

export default function Features() {
  return (
    <section className="features" id="features">
      <div className="section-heading">
        <span>POWERFUL FEATURES</span>
        <h2>Everything you need to do your best work.</h2>
        <p>
          A complete productivity ecosystem designed to help
          teams plan, build, and achieve more together.
        </p>
      </div>

      <div className="feature-grid">
        {features.map((feature, index) => (
          <article className="feature-card" key={index}>
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
            <a href="#about">Learn more →</a>
          </article>
        ))}
      </div>
    </section>
  );
}