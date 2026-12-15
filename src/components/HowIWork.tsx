const practices = [
  [
    "Focused feature ownership",
    "I work across Android, Flutter, React Native and web clients, integrating REST APIs, offline storage and payment flows with clear architecture.",
  ],
  [
    "Clear remote collaboration",
    "Working remotely with international teams, I break requirements into focused milestones and share written updates on progress and technical trade-offs.",
  ],
  [
    "Manual code review before release",
    "I use AI-assisted development tools alongside manual code review, GitHub Actions CI checks and careful device verification before shipping.",
  ],
];

export function HowIWork() {
  return (
    <section className="home-section practice-section" aria-labelledby="practice-title">
      <div className="container">
        <div className="home-section-head">
          <p className="mono-label">Process</p>
          <h2 id="practice-title">How I work</h2>
        </div>
        <div className="practice-notes">
          {practices.map(([title, copy], index) => (
            <article key={title}>
              <span className="practice-number" aria-hidden>{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
