export default function Footer() {
  return (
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
  );
}