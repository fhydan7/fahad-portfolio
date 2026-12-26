import { Portrait } from "@/components/ui/Portrait";
import { profile } from "@/lib/content/profile";

export const metadata = { title: "About Me" };

export default function AboutPage() {
  return (
    <>
      <div className="wrap" style={{ paddingTop: 48, paddingBottom: 32, borderBottom: "1px solid var(--border)" }}>
        <div className="eyebrow">About Me</div>
        <h1 style={{ fontSize: 34 }}>Connecting data, business, and strategy</h1>
      </div>
      <section className="wrap" style={{ paddingTop: 48, paddingBottom: 48, display: "grid", gridTemplateColumns: "2fr 1fr", gap: 48, alignItems: "start" }}>
        <div>
          <Block title="Professional Summary">
            <p>I am a {profile.role} in the {profile.office} at {profile.org}, based in {profile.location}. I turn fragmented operational, clinical and revenue data into one clear view that leaders can act on.</p>
            <p>I hold a Master of Information Technology in Business Analytics, with Distinction, and work with Power BI, SQL, DAX, Python and R.</p>
          </Block>
          <Block title="What I Do">
            <p>I provide strategic KPI tracking, performance analysis and decision support to executive leadership, build KPI libraries aligned to the Balanced Scorecard, and develop predictive models for demand forecasting, no-show risk and billing anomaly detection.</p>
          </Block>
          <Block title="How I Work">
            <p>I partner with cross-functional teams to define KPIs and track business performance, and treat data validation and quality checks as a standing step before any number reaches a dashboard or a stakeholder.</p>
          </Block>
          <Block title="Industry Experience">
            <p>Healthcare analytics across primary care, home health care and digital services at a healthcare group in Saudi Arabia.</p>
          </Block>
          <Block title="Professional Interests">
            <p>Applied AI in business intelligence — I published a 2024 journal article on the impact of conversational AI on business intelligence — alongside KPI governance and strategy analytics.</p>
          </Block>
        </div>
        <div style={{ display: "grid", gap: 16 }}>
          <div className="side-card">
            <div style={{ marginBottom: 18 }}><Portrait size={168} preload /></div>
            <h4>At a Glance</h4>
            <div className="side-row"><span>Role</span><span>{profile.role}</span></div>
            <div className="side-row"><span>Organization</span><span>{profile.org}</span></div>
            <div className="side-row"><span>Location</span><span>{profile.location}</span></div>
            <div className="side-row"><span>Languages</span><span>{profile.languages}</span></div>
          </div>
          <div className="side-card">
            <h4>Education</h4>
            {profile.education.items.map((ed, i) => (
              <div key={i} style={{ marginBottom: i < profile.education.items.length - 1 ? 12 : 0 }}>
                <div style={{ fontSize: 13, color: "var(--text)", fontWeight: 600 }}>{ed.degree}</div>
                <div style={{ fontSize: 12, color: "var(--accent)" }}>{ed.honor}</div>
                <div style={{ fontSize: 12, color: "var(--text-dim)" }}>{ed.school} · {ed.detail}</div>
              </div>
            ))}
          </div>
          <div className="side-card">
            <h4>Core Systems</h4>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {profile.techStack.map((t) => <span key={t} className="tag">{t}</span>)}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 36 }}>
      <h2 style={{ fontSize: 19, marginBottom: 12 }}>{title}</h2>
      <div style={{ color: "var(--text-dim)", fontSize: 14.5, display: "grid", gap: 8, maxWidth: 660 }}>{children}</div>
    </div>
  );
}
