
import { useEffect, useRef, useState } from "react";
import "./Achievements.css";

const achievements = [
  {
    id: "uvaxtreme",
    title: "UvaXtreme 2.0",
    year: "2025",
    award: "3rd-Year Champions",
    subtitle: "Team TripleBytes",
    image: "/images/achievements/uvaxtreme/triplebyte.jpeg",
    description:
      "Secured first place in the third-year category of UvaXtreme 2.0, demonstrating algorithmic problem-solving, teamwork, and time management.",
    organizer:
      "IEEE Computer Society – UWU Student Branch Chapter",
    skills: [
      "Data Structures",
      "Algorithms",
      "Problem-solving",
      "Teamwork",
    ],
    winner: true,
  },
  {
    id: "ieeextreme",
    title: "IEEEXtreme",
    year: "2026",
    award: "Participant",
    subtitle: "Global Programming Competition",
    image: "/images/achievements/ieeextreme/ieeextreame.jpeg",
    description:
      "Participated in the global competitive programming competition, gaining experience in algorithmic challenges and collaborative problem-solving.",
    organizer: "IEEE",
    skills: [
      "Competitive Programming",
      "Problem-solving",
      "Teamwork",
    ],
    winner: false,
  },
];

type Achievement = (typeof achievements)[number];

export default function Achievements() {
  const [selected, setSelected] =
    useState<Achievement | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (selected && dialog && !dialog.open) {
      dialog.showModal();
    }

    if (!selected && dialog?.open) {
      dialog.close();
    }
  }, [selected]);

  return (
    <section
      id="achievements"
      className="achievements-section"
    >
      <div className="achievements-heading">
        <p className="section-label">
          MILESTONES & RECOGNITION
        </p>

        <h2 className="section-title">
          Achievements &amp;{" "}
          <span>Competitions.</span>
        </h2>

        <p className="achievements-intro">
          Exploring challenges, strengthening technical
          skills, and celebrating collaborative achievements.
        </p>
      </div>

      <div className="achievements-grid">
        {achievements.map((achievement) => (
          <article
            key={achievement.id}
            className={`achievement-card ${
              achievement.winner
                ? "achievement-winner"
                : ""
            }`}
          >
            <button
              type="button"
              className="achievement-image-button"
              onClick={() => setSelected(achievement)}
              aria-label={`Enlarge ${achievement.title} photo`}
            >
              <img
                src={achievement.image}
                alt={`${achievement.title} event`}
                loading="lazy"
              />

              <span className="achievement-image-overlay">
                View Photo ↗
              </span>
            </button>

            <div className="achievement-content">
              <div className="achievement-meta">
                <span
                  className={`achievement-status ${
                    achievement.winner
                      ? "winner-status"
                      : ""
                  }`}
                >
                  {achievement.winner && (
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M8 21h8M12 17v4M7 3h10v8a5 5 0 0 1-10 0V3ZM7 5H3v2a4 4 0 0 0 4 4M17 5h4v2a4 4 0 0 1-4 4" />
                    </svg>
                  )}

                  {achievement.award}
                </span>

                <span className="achievement-year">
                  {achievement.year}
                </span>
              </div>

              <h3>{achievement.title}</h3>

              <p className="achievement-subtitle">
                {achievement.subtitle}
              </p>

              <p className="achievement-description">
                {achievement.description}
              </p>

              <div className="achievement-skills">
                {achievement.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>

              <p className="achievement-organizer">
                Organized by {achievement.organizer}
              </p>
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="achievement-lightbox"
        aria-label="Achievement photo viewer"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setSelected(null);
          }
        }}
      >
        {selected && (
          <div className="achievement-lightbox-inner">
            <button
              type="button"
              className="achievement-close"
              onClick={() => setSelected(null)}
              aria-label="Close photo viewer"
              autoFocus
            >
              ×
            </button>

            <img
              src={selected.image}
              alt={`${selected.title} event`}
            />

            <div className="achievement-lightbox-caption">
              <h3>{selected.title}</h3>
              <p>
                {selected.award} · {selected.year}
              </p>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
