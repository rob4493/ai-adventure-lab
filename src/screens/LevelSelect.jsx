import LevelCard from "../components/LevelCard";
import { BookOpenCheck, CheckCircle2, Lightbulb, SearchCheck, Star, TrendingUp } from "lucide-react";
import BackgroundDetails from "../components/BackgroundDetails";
import { pathThemes } from "../data/pathThemes";
import pixelGuide from "../assets/pixel-fullbody.png";
export default function LevelSelect({
  learningPath,
  levels,
  reviewLevel,
  startLevel,
  track,
  goToHome,
  goToReviewHub,
}) {
  const worldDetails = learningPath.worlds ?? track.worlds ?? {};
  const isElementaryPath = learningPath.id === "elementary";
  const completed = levels.filter((level) => level.completed);
  const xp = completed.reduce((total, level) => total + (level.score ?? 0), 0);
  const percent = levels.length ? Math.round(completed.length / levels.length * 100) : 0;
  const theme = isElementaryPath
    ? {
        label: "Solve missions. Follow clues. Stay curious.",
        title: "Digital Discovery Lab",
      }
    : pathThemes[learningPath.id];
  // Group levels under their world headers while preserving the level order inside each world.
  const worlds = levels.reduce((groups, level) => {
    const worldLevels = groups[level.world] ?? [];

    return {
      ...groups,
      [level.world]: [...worldLevels, level],
    };
  }, {});

  return (
    <div className={`app-screen min-h-screen p-4 py-6 text-white ${
      isElementaryPath ? "elementary-theme" : ""
    }`}>
      
      <div className="mission-shell max-w-md mx-auto">
        
        <button
          aria-label="Back to learning dashboard"
          onClick={goToHome}
          className="app-back-button mb-4"
        >
          &lt; Back
        </button>

        <div className="mission-layout">
        <div className="mission-main">
        <div className={`mission-hero app-panel mb-5 rounded-2xl p-5 ${isElementaryPath ? "missionOverview" : ""} ${theme ? "pathOverview" : ""}`}>
          {theme?.id && <BackgroundDetails path={theme.id} />}
          {isElementaryPath && (
            <img
              className="elementary-path-pixel"
              src={pixelGuide}
              alt="Pixel, the circuit fox guide, ready for the next discovery mission"
            />
          )}
          <p className="app-kicker mb-2 flex items-center gap-2 text-xs font-bold uppercase">
            {isElementaryPath && <SearchCheck size={16} aria-hidden="true" />}
            {isElementaryPath ? theme.label : theme?.label ?? "Learning Path"}
          </p>

          <h1 className="text-3xl font-bold mb-2 leading-tight">
            {theme ? theme.title : `${track.title}${learningPath?.id !== track.id ? `: ${learningPath.title}` : ""}`}
          </h1>

          <p className={isElementaryPath ? "hidden sm:block text-slate-300 leading-relaxed" : "text-slate-300 leading-relaxed"}>
            {learningPath.description}
          </p>

          <p className={`mt-3 text-sm text-slate-400 ${isElementaryPath ? "hidden sm:block" : ""}`}>
            {isElementaryPath
              ? "Complete one mission at a time. Guided rounds and clues are here whenever you need them."
              : "Progress unlocks one challenge at a time. Replay completed levels to improve your best XP and stars."}
          </p>

          {isElementaryPath && <p className="mt-2 text-sm text-cyan-100 sm:hidden">Solve missions. Check clues. Think for yourself.</p>}

          <button
            aria-label="Open review hub"
            onClick={goToReviewHub}
            className="mt-4 w-full rounded-xl border border-amber-300/30 bg-amber-300/10 px-4 py-3 text-sm font-bold text-amber-100 transition hover:bg-amber-300/20"
          >
            Open Review Hub
          </button>
        </div>

        <div className="space-y-6">
          {Object.entries(worlds).map(([world, worldLevels]) => (
            <section key={world}>
              <div className="mb-3">
                <h2 className="app-human-kicker text-sm font-bold uppercase">
                  {worldDetails[world]?.title ?? world}
                </h2>

                {worldDetails[world]?.description && (
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">
                    {worldDetails[world].description}
                  </p>
                )}
              </div>

              <div className="space-y-3">
                {worldLevels.map((level) => (
                  <LevelCard
                    key={level.id}
                    level={level}
                    reviewLevel={reviewLevel}
                    startLevel={startLevel}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
        </div>
        {/* Desktop context is derived from the same levels as the mission list. */}
        <aside className="mission-sidebar" aria-label="Path progress">
          <section className="app-panel mission-summary">
            <h2><TrendingUp size={21} aria-hidden="true" /> Your progress</h2>
            <p className="mission-progress-count">{completed.length} / {levels.length}</p>
            <p>Missions complete</p>
            <progress aria-label="Missions complete" value={completed.length} max={levels.length || 1} />
            <p className="text-sm">{percent}% of this path complete</p>
          </section>
          <section className="app-panel mission-summary">
            <h2><Star size={21} aria-hidden="true" /> Your XP</h2>
            <p className="mission-progress-count">{xp} <span className="text-base">XP</span></p>
          </section>
          <section className="app-panel mission-summary">
            <h2><BookOpenCheck size={21} aria-hidden="true" /> Learning goals</h2>
            <ul className="mission-goals">
              {levels.map((level) => (
                <li key={level.id}>
                  <CheckCircle2 size={17} aria-hidden="true" className={level.completed ? "text-emerald-300" : "text-slate-500"} />
                  <span>{level.title}<small>{level.completed ? "Complete" : level.unlocked ? "Ready to start" : "Locked"}</small></span>
                </li>
              ))}
            </ul>
          </section>
          <section className="app-panel mission-summary">
            <h2><Lightbulb size={21} aria-hidden="true" /> Tip from Pixel</h2>
            <p>{completed.length === levels.length
              ? "Revisit a mission or open the Review Hub to practice skills."
              : "Try the next unlocked mission. Take your time and check the clues."}</p>
            <button className="app-back-button mt-3" onClick={goToReviewHub}>Open Review Hub</button>
          </section>
        </aside>
        </div>
      </div>
    </div>
  );
}
