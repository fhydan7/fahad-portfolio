export interface Project {
  slug: string;
  category: "Strategy" | "Data Analytics" | "Business Intelligence" | "Healthcare" | "KPI Development" | "Business Analysis";
  title: string;
  org?: string;
  status: "pos" | "warn" | "build";
  statusLabel: string;
  summary: string;
  kpis: string[];
  businessContext: string;
  problem: string;
  myRole: string;
  businessQuestion: string;
  data: string;
  method: string;
  technology: string[];
  finding: string;
  recommendation: string;
  impact: string;
  lessonsLearned: string;
  confidential?: boolean; // shown as a card only, with no detail page
  relatedDashboard?: string; // slug under /dashboard-lab — illustrative synthetic demo only
}

// Only projects named on Fahad's CV are listed here. Additional projects can be
// added through the Admin area as they're confirmed — see the "never invent" rule.
export const projects: Project[] = [
  {
    slug: "smo-analytics",
    category: "Strategy",
    org: "Meena Health",
    title: "Strategic Management Office (SMO) Analytics",
    status: "pos", statusLabel: "Active, since Jun 2026",
    summary: "Supporting the office with strategic KPI tracking, performance analysis and decision support for executive leadership.",
    kpis: ["62 KPIs", "Balanced Scorecard"],
    businessContext: "The Strategic Management Office gives executive leadership strategic KPI tracking, performance analysis and decision support.",
    problem: "—",
    myRole: "Built a dictionary of 62 KPIs with governance standards, and KPI libraries for primary care and home health care aligned to the Balanced Scorecard.",
    businessQuestion: "—",
    data: "—",
    method: "KPI governance, Balanced Scorecard alignment, predictive modeling, and SWOT and Ansoff growth analysis.",
    technology: ["KPI Governance", "Balanced Scorecard", "Predictive Modeling"],
    finding: "—",
    recommendation: "—",
    impact: "—",
    lessonsLearned: "—",
    relatedDashboard: "executive-strategy",
  },
  {
    slug: "multi-business-line-dashboards",
    category: "Business Intelligence",
    org: "Meena Health",
    title: "Multi-Business-Line Performance Dashboards",
    status: "pos", statusLabel: "Active, since Apr 2025",
    summary: "Led design and delivery of dashboards spanning home healthcare, hospital-at-home, vaccination, digital services, primary care and group operations, bringing fragmented data into one governed source.",
    kpis: ["5 Business Units", "30% Faster Reporting"],
    businessContext: "Business leaders across several units needed a consistent, timely view of performance instead of manual, ad-hoc reporting.",
    problem: "Manual reporting was slow and inconsistent, delaying data-driven decisions across business units.",
    myRole: "Led the end-to-end design and delivery of the dashboards and partnered with cross-functional teams to define the underlying KPIs.",
    businessQuestion: "How can dashboard design give leadership a consistent, timely view of performance across business units?",
    data: "Operational and performance data spanning multiple business units.",
    method: "Power BI for visualization, SQL for data extraction, and R for analytical validation and statistical analysis.",
    technology: ["Power BI", "SQL", "R"],
    finding: "Reporting time was reduced by 30% once dashboards replaced manual reporting, across 5 business units.",
    recommendation: "Extend the same dashboard framework to additional teams and metrics as they're prioritized.",
    impact: "Enabled data-driven decisions across 5 business units.",
    lessonsLearned: "Standardizing the dashboard framework up front saved more time than optimizing individual reports one at a time.",
    relatedDashboard: "healthcare-executive",
  },
  {
    slug: "independent-digital-product",
    category: "Business Analysis",
    title: "Independent Digital Product (Confidential)",
    status: "pos", statusLabel: "Confidential",
    summary: "A digital product I designed and built. Details are confidential.",
    kpis: [],
    confidential: true,
    businessContext: "—", problem: "—", myRole: "—", businessQuestion: "—", data: "—", method: "—",
    technology: [],
    finding: "—", recommendation: "—", impact: "—", lessonsLearned: "—",
  },
  {
    slug: "op-bank-prototype",
    category: "Business Analysis",
    org: "University of Newcastle",
    title: "OP-Bank: Banking App Prototype",
    status: "pos", statusLabel: "Completed, 2024",
    summary: "Designed a banking app prototype through user research, iterative design and usability testing, with a focus on accessibility.",
    kpis: ["User-Centered Design"],
    businessContext: "An academic project applying user-centered design methodology to a banking product concept.",
    problem: "— placeholder: add specific problem framing if sharing this project in more depth —",
    myRole: "Designed and developed the prototype following user-centered design principles.",
    businessQuestion: "— placeholder —",
    data: "— placeholder —",
    method: "User research, iterative design and usability testing.",
    technology: ["Web Design", "Prototyping"],
    finding: "— placeholder —",
    recommendation: "— placeholder —",
    impact: "— placeholder —",
    lessonsLearned: "— placeholder —",
  },
];

export const projectCategories = ["Strategy", "Data Analytics", "Business Intelligence", "Healthcare", "KPI Development", "Business Analysis"] as const;
