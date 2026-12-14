import { ArrowLeft, Sparkles } from "lucide-react";
import lynnPortrait from "../assets/team/Lynn.jpeg";
import malgosiaPortrait from "../assets/team/Malgosia.jpeg";
import paulaPortrait from "../assets/team/Paula.jpg";
import pixelPortrait from "../assets/pixel-fullbody.jpg";
import robertPortrait from "../assets/team/Robert.jpeg";
import zariaPortrait from "../assets/team/Zaria.jpeg";

// Keeping the roster in data makes future role or team changes a single edit.
const teamMembers = [
  {
    name: "Robert",
    role: "Founder & Technical Lead",
    image: robertPortrait,
    imagePosition: "center",
    accent: "cyan",
  },
  {
    name: "Malgosia",
    role: "Brand & Marketing Lead",
    image: malgosiaPortrait,
    imagePosition: "center",
    accent: "sky",
  },
  {
    name: "Lynn",
    role: "Growth & Customer Research Lead",
    image: lynnPortrait,
    imagePosition: "center",
    accent: "amber",
  },
  {
    name: "Zaria",
    role: "Project & Web Operations Lead",
    image: zariaPortrait,
    imagePosition: "62% center",
    accent: "mint",
  },
  {
    name: "Paula",
    role: "Beta / QA Tester",
    image: paulaPortrait,
    imagePosition: "center",
    accent: "violet",
  },
];

export default function TeamScreen({ goBack, backLabel }) {
  return (
    <div className="app-screen team-screen min-h-screen text-white">
      <main className="team-shell mx-auto w-full max-w-7xl">
        <header className="team-nav">
          <p className="team-brand">
            <img src="/ailearn-icon-192.png" alt="" width="36" height="36" />
            AILearn
          </p>
          <button
            type="button"
            className="team-home-button"
            onClick={goBack}
          >
            <ArrowLeft size={18} aria-hidden="true" />
            <span>{backLabel}</span>
          </button>
        </header>

        <section className="team-hero" aria-labelledby="team-heading">
          <div className="team-hero-copy">
            <div className="team-kicker">
              <Sparkles size={16} aria-hidden="true" />
              <span>About us</span>
            </div>

            <h1 id="team-heading">
              The people behind <span>the adventure.</span>
            </h1>

            <p>
              We&apos;re building a space to learn AI with curiosity, critical
              thinking, and confidence, while keeping people in control.
            </p>
          </div>

          <aside className="team-pixel-card" aria-label="Meet Pixel">
            <img
              src={pixelPortrait}
              alt="Pixel, the red circuit fox mascot wearing glasses"
            />
            <div>
              <p className="team-pixel-kicker">Meet Pixel</p>
              <h2>Fan vote winner</h2>
              <p>Your guide to exploring AI.</p>
            </div>
          </aside>
        </section>

        <section className="team-roster" aria-labelledby="roster-heading">
          <div className="team-roster-heading">
            <p className="app-kicker text-xs font-black uppercase">Our team</p>
            <h2 id="roster-heading">Different strengths. One shared mission.</h2>
          </div>

          <ul className="team-grid">
            {teamMembers.map((member) => (
              <li className={`team-member team-member-${member.accent}`} key={member.name}>
                <div className="team-portrait-frame">
                  <img
                    src={member.image}
                    alt={`${member.name}, ${member.role}`}
                    style={{ objectPosition: member.imagePosition }}
                  />
                </div>
                <div className="team-member-copy">
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
