import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import About from "../components/About";
import Footer from "../components/Footer";
export default function Home() {
  

  return (
    <main>
      {/*navbar*/}
      <Navbar />

      {/* Hero Section */}
      <Hero />
     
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
      <Features />

      {/* About Section */}
      <About />

      {/* Footer */}
      <Footer />
    </main>
  );
}