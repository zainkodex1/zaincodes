const practices = [
  ["Own the whole feature", "I work from the interface through the API integration and tests. I keep the product behavior and the implementation in view together."],
  ["Write down the decisions", "I work in small remote teams, use Agile to plan in small increments, and share written updates on what shipped, what changed, and what needs a decision."],
  ["Check the work before release", "I use CI/CD and AI-assisted development tools to speed up delivery. I review the code and keep the same testing standards."],
];

export function HowIWork() {
  return (
    <section className="home-section practice-section" aria-labelledby="practice-title">
      <div className="container">
        <div className="home-section-head">
          <p className="mono-label"><span>03</span> Process</p>
          <h2 id="practice-title">How I work</h2>
        </div>
        <div className="practice-notes">
          {practices.map(([title, copy], index) => (
            <article key={title}>
              <span className="practice-number" aria-hidden>{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3><p>{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
