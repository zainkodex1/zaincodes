import { TechIcon } from "@/components/brand/TechIcon";

type Category = { id: number; title: string; skills: Array<{ id: number; name: string }> };

const groups = [
  { name: "Mobile", tools: ["Kotlin", "Hilt", "Retrofit", "Room", "Media3", "WorkManager", "Flutter", "Dart", "Riverpod", "Provider", "Dio"] },
  { name: "Backend & APIs", tools: ["Node.js", "PostgreSQL", "Prisma", "Drizzle", "Cloudflare Workers / D1", "Firebase", "Stripe", "Twilio"] },
  { name: "Web & Full-Stack", tools: ["React", "Next.js", "TypeScript", "Desktop Apps"] },
  { name: "Tools & AI-Assisted", tools: ["Cursor AI", "Google Antigravity", "Git", "CI/CD", "Agile", "Play Store publishing"] },
];

const superseded = new Set([
  "Android (Kotlin)", "Flutter & Dart", "Android (Java)", "Java Spring Boot", "Firebase & Push Notifications",
  "Node.js / Express", "React & Next.js", "WordPress", "HTML5 / CSS3 / JS",
  "VS Code & Cursor AI", "Git & GitHub", "Android Studio & Gradle",
]);
const core = new Set(groups.flatMap((group) => group.tools.map((tool) => tool.toLowerCase())));

export function SkillsShowcase({ categories }: { categories: Category[] }) {
  const additional = [...new Set(categories.flatMap((category) => category.skills.map((skill) => skill.name.trim())))]
    .filter((tool) => tool && !core.has(tool.toLowerCase()) && !superseded.has(tool));
  const stack = additional.length ? [...groups, { name: "Also in my toolkit", tools: additional }] : groups;

  return (
    <section className="home-section stack-section" id="skills" aria-labelledby="stack-title">
      <div className="container">
        <div className="home-section-head">
          <p className="mono-label">Stack</p>
          <h2 id="stack-title">Tools I use</h2>
        </div>
        <div className="stack-groups">
          {stack.map(({ name, tools }) => (
            <section key={name} className="stack-group">
              <h3>{name}</h3>
              <ul>{tools.map((tool) => <li key={tool} className="tool-chip"><TechIcon name={tool} size={20} />{tool}</li>)}</ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
