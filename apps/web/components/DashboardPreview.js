export default function DashboardPreview() {
  return (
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
  );
}