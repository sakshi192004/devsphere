export default function Home() {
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

  return (
    <main>
      {/* Navbar */}
      <nav className="navbar">
        <a href="#" className="logo">
          Dev<span>Sphere</span>
        </a>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#features" className="nav-button">
          Get Started <span>→</span>
        </a>
      </nav>

      {/* Hero Section */}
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

        {/* Dashboard Preview */}
        <div className="dashboard-preview">
          <div className="dashboard-topbar">
            <div className="dashboard-brand">
              <span className="dashboard-brand-icon">D</span>
              DevSphere
            </div>

            <div className="dashboard-top-links">
              <span>Overview</span>
              <span>Projects</span>
              <span>Tasks</span>
            </div>

            <div className="dashboard-avatar">SM</div>
          </div>

          <div className="dashboard-content">
            <div className="dashboard-sidebar">
              <p>WORKSPACE</p>
              <span className="active-menu">▦ Overview</span>
              <span>◈ My Projects</span>
              <span>✓ My Tasks</span>
              <span>◷ Calendar</span>

              <p className="sidebar-heading">TOOLS</p>
              <span>✦ AI Assistant</span>
              <span>⚙ Settings</span>
            </div>

            <div className="dashboard-main">
              <div className="dashboard-welcome">
                <div>
                  <p>WORKSPACE OVERVIEW</p>
                  <h2>Welcome back!</h2>
                  <span>Here's what's happening with your projects.</span>
                </div>

                <button>+ New Project</button>
              </div>

              <div className="dashboard-stats">
                <div className="dashboard-stat">
                  <span>Total Projects</span>
                  <strong>12</strong>
                  <small>↗ Active workspace</small>
                </div>

                <div className="dashboard-stat">
                  <span>Active Tasks</span>
                  <strong>28</strong>
                  <small>↗ In progress</small>
                </div>

                <div className="dashboard-stat">
                  <span>Completed</span>
                  <strong>86</strong>
                  <small>✓ Tasks completed</small>
                </div>
              </div>

              <div className="dashboard-project">
                <div className="project-heading">
                  <h3>Recent Projects</h3>
                  <span>View all →</span>
                </div>

                <div className="project-row">
                  <div>
                    <strong>Website Redesign</strong>
                    <span>Design & Development</span>
                  </div>
                  <div className="project-progress">
                    <strong>75%</strong>
                    <div><span style={{ width: "75%" }}></span></div>
                  </div>
                </div>

                <div className="project-row">
                  <div>
                    <strong>Mobile App Development</strong>
                    <span>Product Engineering</span>
                  </div>
                  <div className="project-progress">
                    <strong>45%</strong>
                    <div><span style={{ width: "45%" }}></span></div>
                  </div>
                </div>

                <div className="project-row">
                  <div>
                    <strong>Marketing Dashboard</strong>
                    <span>Analytics & Research</span>
                  </div>
                  <div className="project-progress">
                    <strong>90%</strong>
                    <div><span style={{ width: "90%" }}></span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div>
          <h2>One Workspace.</h2>
          <p>Everything connected, nothing scattered.</p>
        </div>

        <div className="stats-grid">
          <div>
            <strong>01</strong>
            <span>Unified Workspace</span>
          </div>
          <div>
            <strong>24/7</strong>
            <span>Team Accessibility</span>
          </div>
          <div>
            <strong>∞</strong>
            <span>Ideas & Possibilities</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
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

      {/* About Section */}
      <section className="about" id="about">
        <span>WHY DEVSPHERE?</span>
        <h2>
          Less chaos.
          <br />
          <span>More meaningful work.</span>
        </h2>

        <p>
          DevSphere brings projects, tasks, people, and ideas
          together in one intelligent workspace. Our goal is to
          make teamwork simpler and development more productive.
        </p>

        <a href="#features" className="primary-button">
          Explore Features →
        </a>
      </section>

      {/* Footer */}
      <footer id="contact">
        <div className="footer-content">
          <div>
            <a href="#" className="logo">
              Dev<span>Sphere</span>
            </a>
            <p>
              Build better products.
              <br />
              Collaborate smarter.
            </p>
          </div>

          <div>
            <h4>Platform</h4>
            <a href="#features">Features</a>
            <a href="#about">About</a>
          </div>

          <div>
            <h4>Get Started</h4>
            <a href="#features">Explore Platform</a>
            <a href="#contact">Contact</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 DevSphere. All rights reserved.</p>
          <p>Designed for better collaboration.</p>
        </div>
      </footer>
    </main>
  );
}