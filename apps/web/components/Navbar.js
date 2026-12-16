export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        Dev<span>Sphere</span>
      </div>

      <div className="nav-links">
        <a href="#features">Features</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>

      <button className="nav-button">
        Get Started
      </button>
    </nav>
  );
}