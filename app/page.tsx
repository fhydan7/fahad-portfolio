import Link from "next/link";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Portrait } from "@/components/ui/Portrait";
import { profile, timeline } from "@/lib/content/profile";
import { projects } from "@/lib/content/projects";
import { useCases } from "@/lib/content/useCases";
import { dashboardConfigs } from "@/lib/content/dashboardConfigs";

const results = [
  { num: "30%", title: "Less reporting time", desc: "Designed Power BI dashboards for 5 business units." },
  { num: "40%", title: "Fewer data errors", desc: "Introduced validation and quality checks before numbers reach a report." },
  { num: "80%", title: "Better query performance", desc: "Redesigned a complex insurance claims query." },
  { num: "20%", title: "Higher operational efficiency", desc: "Analyzed trends and process improvement opportunities." },
  { num: "62", title: "KPIs in one dictionary", desc: "Built with governance standards, alongside KPI libraries aligned to the Balanced Scorecard." },
  { num: "12", title: "Project implementations", desc: "Presented findings that contributed to implementation, with cross-functional teams." },
];

const value = [
  { n: "01", title: "Find what matters", desc: "I dig through large operational datasets to find the trends, gaps and opportunities a business can act on." },
  { n: "02", title: "Build it to last", desc: "I define the KPIs, validate the data and build dashboards that business units keep using after launch." },
  { n: "03", title: "Make the decision easy", desc: "I present findings in plain business language, so leaders know what to do next, not just what happened." },
];

const skills = [
  { group: "Data & programming", items: ["SQL & PL/SQL", "DAX", "Python", "R", "Statistical analysis", "Predictive modeling"] },
  { group: "Tools & databases", items: ["Microsoft Power BI", "Microsoft Excel (advanced)", "Oracle Database", "MongoDB"] },
  { group: "Business intelligence", items: ["Dashboard development", "KPI governance", "Balanced Scorecard", "Board reporting"] },
  { group: "Data management", items: ["Data warehousing", "ETL", "Data quality & validation"] },
  { group: "Strategy & sector", items: ["Strategic analysis (SWOT, Ansoff)", "Healthcare, revenue & operational analytics", "Digital transformation", "Stakeholder management", "Saudi regulations (NPHIES, CBAHI)"] },
];

export default function Home() {
  const role = timeline[0];
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="wrap" style={{ display: "grid", gridTemplateColumns: "1.35fr 1fr", gap: 56, alignItems: "center" }}>
          <div>
            <div className="hero-id rise">
              <Portrait size={112} preload />
              <div>
                <div className="hero-name">{profile.name}</div>
                <span className="badge-open">Open to new opportunities</span>
              </div>
            </div>
            <h1 className="hero-title rise">
              I turn complex data into <span className="hl">decisions</span> leaders act on.
            </h1>
            <p className="lede rise" style={{ marginTop: 20, fontSize: 17, maxWidth: 600 }}>
              Senior Data Analyst in the {profile.office} at {profile.org}, a healthcare group in Riyadh. I turn fragmented operational, clinical and revenue data into one clear view that leaders can act on.
            </p>
            <div className="rise" style={{ display: "flex", gap: 12, marginTop: 30, flexWrap: "wrap" }}>
              <a href={profile.contact.cv} download className="btn btn-primary">Download CV</a>
              <a href={`mailto:${profile.contact.email}?subject=Opportunity%20for%20Fahad%20Dahish`} className="btn btn-ghost">Email me</a>
              <a href={profile.contact.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">LinkedIn</a>
            </div>
            <div className="rise" style={{ display: "flex", gap: 8, marginTop: 28, flexWrap: "wrap" }}>
              {["Power BI", "SQL", "Python", "KPI Governance", "Strategy Analytics", "Healthcare Analytics"].map((t) => <span key={t} className="tag">{t}</span>)}
            </div>
          </div>
          <div className="card rise" style={{ padding: 28, gap: 22 }}>
            <div style={{ fontSize: 12, color: "var(--text-faint)", textTransform: "uppercase", letterSpacing: "0.08em" }}>Results at a glance</div>
            <div className="stat-grid">
              {[["30%", "less reporting time"], ["40%", "fewer data errors"], ["80%", "better query performance"], ["62", "KPIs documented"]].map(([n, l]) => (
                <div key={l}><div className="stat-num">{n}</div><div style={{ fontSize: 13, color: "var(--text-dim)", marginTop: 6 }}>{l}</div></div>
              ))}
            </div>
            <div style={{ borderTop: "1px solid var(--border)", paddingTop: 14, fontSize: 13, color: "var(--text-dim)" }}>
              {profile.role} · {profile.location} · {profile.languages}
            </div>
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section className="wrap section">
        <h2 className="section-title">Results I&apos;ve delivered</h2>
        <p className="section-sub">Measured outcomes from my work at Meena Health, not job descriptions.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18, marginTop: 32 }}>
          {results.map((r) => (
            <div key={r.title} className="card" style={{ gap: 8 }}>
              <div className="stat-num">{r.num}</div>
              <div style={{ fontSize: 16, fontWeight: 600 }}>{r.title}</div>
              <p style={{ fontSize: 13.5, color: "var(--text-dim)" }}>{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW I CREATE VALUE */}
      <section>
        <div className="wrap section">
          <h2 className="section-title">How I create value</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18, marginTop: 32 }}>
            {value.map((v) => (
              <div key={v.n} className="card" style={{ gap: 0 }}>
                <div className="num-tile">{v.n}</div>
                <h3 style={{ fontSize: 20, margin: "18px 0 8px" }}>{v.title}</h3>
                <p style={{ fontSize: 14.5, color: "var(--text-dim)" }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="wrap section">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, flexWrap: "wrap" }}>
          <h2 className="section-title">Experience</h2>
          <Link href="/career" className="btn btn-ghost btn-sm">Full experience</Link>
        </div>
        <div className="card" style={{ marginTop: 28, padding: 28, gap: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
            <div>
              <h3 style={{ fontSize: 22 }}>{role.title}</h3>
              <div style={{ color: "var(--accent)", fontWeight: 500, marginTop: 4 }}>{role.org}</div>
            </div>
            <div className="mono" style={{ fontSize: 13, color: "var(--text-dim)" }}>{role.period} · {role.location}</div>
          </div>
          <ul style={{ paddingLeft: 18, display: "grid", gap: 10, fontSize: 14.5, color: "var(--text-dim)" }}>
            {role.responsibilities.map((r, i) => <li key={i}>{r}</li>)}
          </ul>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{role.tools.map((t) => <span key={t} className="tag">{t}</span>)}</div>
        </div>
      </section>

      {/* SKILLS */}
      <section>
        <div className="wrap section">
          <h2 className="section-title">Skills</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 16, marginTop: 28 }}>
            {skills.map((g) => (
              <div key={g.group} className="card" style={{ gap: 0 }}>
                <div style={{ fontSize: 12, color: "var(--text-faint)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>{g.group}</div>
                <ul style={{ listStyle: "none", display: "grid", gap: 8, fontSize: 14.5 }}>
                  {g.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROOF OF WORK */}
      <section className="wrap section">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, flexWrap: "wrap" }}>
          <div>
            <h2 className="section-title">See how I work</h2>
            <p className="section-sub">Interactive dashboards built on synthetic demonstration data, so you can judge my design, KPI thinking and storytelling first-hand.</p>
          </div>
          <Link href="/dashboard-lab" className="btn btn-primary btn-sm">Open all dashboards</Link>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18, marginTop: 28 }}>
          {dashboardConfigs.slice(0, 6).map((d) => (
            <Link key={d.slug} href={`/dashboard-lab/${d.slug}`} className="card">
              <h3 style={{ fontSize: 16, fontWeight: 600 }}>{d.title}</h3>
              <p style={{ fontSize: 13.5, color: "var(--text-dim)" }}>{d.businessQuestion}</p>
              <div style={{ marginTop: "auto", paddingTop: 10, fontSize: 13, color: "var(--accent)", fontWeight: 500 }}>Open dashboard →</div>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 72 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, flexWrap: "wrap" }}>
          <div>
            <h2 className="section-title">Range across industries</h2>
            <p className="section-sub">Ten illustrative analyses (strategy, business and data) across Saudi retail, food, sport, government and more. Hypothetical, built to show how I think.</p>
          </div>
          <Link href="/use-cases" className="btn btn-ghost btn-sm">All use cases</Link>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 12, marginTop: 24 }}>
          {useCases.map((u) => (
            <Link key={u.slug} href={`/use-cases/${u.slug}`} className="card" style={{ gap: 6, padding: 16 }}>
              <span className="card-tag" style={{ fontSize: 10.5 }}>{u.industry}</span>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{u.title}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* PROJECTS + EDUCATION */}
      <section>
        <div className="wrap section" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
          <div>
            <h2 className="section-title" style={{ marginBottom: 20 }}>Education</h2>
            <div style={{ display: "grid", gap: 18 }}>
              {profile.education.items.map((e) => (
                <div key={e.degree} style={{ borderLeft: "3px solid var(--accent)", paddingLeft: 16 }}>
                  <div style={{ fontWeight: 600 }}>{e.degree}</div>
                  <div style={{ fontSize: 14, color: "var(--text-dim)" }}>{e.honor} · {e.school} · {e.detail}</div>
                </div>
              ))}
            </div>
            <h3 style={{ fontSize: 17, margin: "28px 0 12px" }}>Recognition</h3>
            <ul style={{ paddingLeft: 18, display: "grid", gap: 6, fontSize: 14, color: "var(--text-dim)" }}>
              {profile.honors.slice(0, 2).map((h) => <li key={h}>{h}</li>)}
              <li>Published: The Impact of Conversational AI on Business Intelligence (2024)</li>
            </ul>
          </div>
          <div>
            <h2 className="section-title" style={{ marginBottom: 20 }}>Selected projects</h2>
            <div style={{ display: "grid", gap: 14 }}>
              {projects.map((p) => (
                <ProjectCard key={p.slug} project={p} style={{ gap: 6 }}>
                  <span className="card-tag">{p.category}</span>
                  <div style={{ fontWeight: 600 }}>{p.title}</div>
                  <p style={{ fontSize: 13.5, color: "var(--text-dim)" }}>{p.summary}</p>
                </ProjectCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="wrap" style={{ paddingTop: 72, paddingBottom: 90 }}>
        <div className="card cta-card">
          <h2 style={{ fontSize: 30, maxWidth: 620 }}>Looking for an analyst who ties data to business results?</h2>
          <p style={{ maxWidth: 520, opacity: 0.9 }}>I&apos;m open to Senior Data Analyst, Business Intelligence and Strategy &amp; Performance roles. Let&apos;s talk.</p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center", marginTop: 8 }}>
            <a href={`mailto:${profile.contact.email}?subject=Opportunity%20for%20Fahad%20Dahish`} className="btn btn-primary">Email me</a>
            <a href={profile.contact.cv} download className="btn btn-ghost">Download CV</a>
            <a href={profile.contact.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">LinkedIn</a>
          </div>
        </div>
      </section>
    </>
  );
}
