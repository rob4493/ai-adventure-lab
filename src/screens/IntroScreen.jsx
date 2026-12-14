import {
  ChartNoAxesCombined,
  Clock,
  Gamepad2,
  GraduationCap,
  Laptop,
  Building2,
  Play,
  Settings,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import pixel from "../assets/pixel-fullbody.png";
import { feedbackUrl } from "../data/siteLinks";
import "./landing.css";

const benefits = [
  { icon: Gamepad2, title: "Learn by doing", detail: "Play short lessons and real-world challenges." },
  { icon: ShieldCheck, title: "Use AI responsibly", detail: "Check answers, protect privacy, and stay in control." },
  { icon: ChartNoAxesCombined, title: "Track your progress", detail: "Earn XP, unlock levels, and revisit skills." },
];

const audiences = [
  { icon: GraduationCap, name: "Students" },
  { icon: UsersRound, name: "Everyday Users" },
  { icon: Laptop, name: "Workplaces", planned: true },
  { icon: Building2, name: "Organizations", planned: true },
];

export default function IntroScreen({
  goToHome,
  goToLevels,
  goToSettings,
  goToTeam,
  hasStarted,
  openAccount,
}) {
  const learn = hasStarted ? goToLevels : goToHome;
  const learnLabel = hasStarted ? "Continue Learning" : "Start Learning";

  return (
    <div className="landing-screen">
      <header className="landing-header">
        <div className="landing-container landing-header-row">
          <a className="landing-brand" href="#app-main" aria-label="AILearn home">
            <img src="/ailearn-icon-192.png" alt="" width="52" height="52" />
            <span><span>AI</span>Learn</span>
          </a>
          <nav className="landing-nav" aria-label="Main navigation">
            <a href="#app-main" aria-current="page">Home</a>
            <button type="button" onClick={goToHome}>Learn</button>
            <button type="button" onClick={goToTeam}>About Us</button>
            <a href={feedbackUrl} target="_blank" rel="noreferrer" aria-label="Contact (opens feedback form in a new tab)">Contact</a>
          </nav>
          {openAccount ? (
            <button type="button" className="landing-account" onClick={openAccount}>
              Sign in / Create account
            </button>
          ) : (
            <span className="landing-account">
              <Clock size={18} aria-hidden="true" /> Accounts Coming Soon
            </span>
          )}
        </div>
      </header>

      <main id="landing-main" tabIndex={-1}>
        <section className="landing-hero" aria-labelledby="landing-heading">
          <div className="landing-container landing-hero-layout">
            <div className="landing-hero-copy">
              <h1 id="landing-heading"><span className="landing-brand-text"><span>AI</span>Learn</span></h1>
              <p className="landing-tagline">Build real-world AI skills.</p>
              <p className="landing-description">
                Learn how to use AI effectively, safely, and responsibly through hands-on challenges.
              </p>
              <button type="button" className="landing-button landing-primary landing-hero-action" onClick={learn}>
                <Play size={21} fill="currentColor" aria-hidden="true" /> {learnLabel}
              </button>
            </div>
            <div className="landing-pixel">
              <img src={pixel} alt="Pixel, the red circuit fox mascot wearing glasses" fetchPriority="high" />
              <p className="landing-pixel-note"><strong>Meet <span>Pixel!</span></strong> Your AI learning guide.</p>
            </div>
          </div>
        </section>

        <section className="landing-about" aria-labelledby="about-ailearn">
          <div className="landing-container landing-about-layout">
            <div className="landing-about-copy">
              <h2 id="about-ailearn">What is AILearn?</h2>
              <p>Practice using AI in everyday situations, from asking better questions to deciding when an answer needs a second look.</p>
            </div>
            <ul className="landing-benefits">
              {benefits.map(({ icon: Icon, title, detail }) => (
                <li key={title}>
                  <Icon size={30} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="landing-start" aria-labelledby="start-heading">
          <div className="landing-container">
            <h2 id="start-heading">Find your learning path</h2>
            <button type="button" className="landing-button landing-primary" onClick={goToHome}>
              <Play size={19} fill="currentColor" aria-hidden="true" /> Explore Learning Paths
            </button>
            <ul className="landing-audiences">
              {audiences.map(({ icon: Icon, name, planned }) => (
                <li key={name}>
                  <Icon size={27} aria-hidden="true" />
                  <span>{name}{planned && <small>Planned</small>}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="landing-container landing-footer-row">
          <button type="button" onClick={goToTeam}><UsersRound size={17} aria-hidden="true" /> Meet the Team</button>
          <button type="button" onClick={goToSettings}><Settings size={17} aria-hidden="true" /> Settings &amp; About</button>
        </div>
      </footer>
    </div>
  );
}
