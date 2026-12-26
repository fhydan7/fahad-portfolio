export interface ExpertiseCategory {
  name: string;
  skills: { name: string; evidence: string }[];
}

export const expertiseMatrix: ExpertiseCategory[] = [
  {
    name: "Data Analytics",
    skills: [
      { name: "SQL", evidence: "Used to extract, transform, and report on datasets exceeding two million records." },
      { name: "Advanced Excel", evidence: "Applied alongside SQL for reporting that improved accuracy and turnaround time by 25%." },
      { name: "Data Validation & Quality", evidence: "Validation and quality checks that reduced data errors by 40%." },
      { name: "Trend & Pattern Analysis", evidence: "In-depth analysis of trends and patterns that drove a 20% increase in operational efficiency." },
      { name: "Trend & Variance Analysis", evidence: "Demonstrated live in every Dashboard Lab trend chart (synthetic demonstration data)." },
      { name: "Predictive Modeling", evidence: "Models for demand forecasting, no-show risk and billing anomaly detection." },
      { name: "Data Warehousing", evidence: "Built the organization's data warehouse, with a full data dictionary and validated data model." },
      { name: "Segmentation", evidence: "Patient cohort segmentation demonstrated in the Patient Retention dashboard (synthetic demonstration data)." },
    ],
  },
  {
    name: "Business Intelligence",
    skills: [
      { name: "Power BI", evidence: "Designed and maintained interactive dashboards enabling data-driven decisions across 5 business units." },
      { name: "Executive & KPI Dashboards", evidence: "Multi-Business-Line Performance Dashboards, Meena Health." },
      { name: "Data Visualization", evidence: "11 working dashboards in this platform's Dashboard Lab, filter-responsive and config-driven (synthetic demonstration data)." },
      { name: "Performance Reporting", evidence: "Dashboard-driven reporting that cut reporting time by 30% across business units." },
    ],
  },
  {
    name: "Business Analysis",
    skills: [
      { name: "Requirements Gathering", evidence: "Partnered with cross-functional teams to define KPIs across multiple business units." },
      { name: "Stakeholder Communication", evidence: "Presented analytical findings to stakeholders in clear, actionable reports and dashboards." },
      { name: "Process Improvement", evidence: "Identified process-improvement opportunities that drove a 20% efficiency gain." },
      { name: "User-Centered Design", evidence: "OP-Bank banking app prototype, University of Newcastle (2024)." },
    ],
  },
  {
    name: "Strategy & Planning",
    skills: [
      { name: "KPI Governance", evidence: "Built a dictionary of 62 KPIs with governance standards." },
      { name: "Performance Tracking", evidence: "Strategic KPI tracking and decision support for executive leadership; 6 core metrics tracked with cross-functional teams." },
      { name: "Strategic Analysis (SWOT, Ansoff)", evidence: "Organization-wide SWOT and Ansoff growth analysis supporting strategic planning." },
      { name: "Balanced Scorecard", evidence: "KPI libraries for primary care and home health care aligned to the Balanced Scorecard." },
    ],
  },
  {
    name: "Healthcare Analytics",
    skills: [
      { name: "Healthcare Business Intelligence", evidence: "Analytics across primary care, home health care and digital services at a healthcare group in Saudi Arabia." },
      { name: "Dashboard Development", evidence: "Interactive dashboards supporting operational and revenue-driven decisions in a healthcare setting." },
      { name: "Saudi Healthcare Regulations", evidence: "Working knowledge of NPHIES and CBAHI." },
      { name: "Capacity & Retention Analytics", evidence: "Demonstrated in the Dashboard Lab's Home Healthcare and Patient Retention dashboards (synthetic demonstration data)." },
    ],
  },
  {
    name: "Technology",
    skills: [
      { name: "Power BI", evidence: "Primary BI tool for dashboard development." },
      { name: "SQL", evidence: "Core language for data extraction, transformation, and reporting." },
      { name: "Excel", evidence: "Advanced formulas and reporting workflows." },
      { name: "R", evidence: "Statistical and analytical work." },
      { name: "PL/SQL & Oracle Database", evidence: "Redesigned a complex insurance claims query, improving its performance by 80%." },
      { name: "Python", evidence: "Certified in Machine Learning with Python for Healthcare Professionals (2026)." },
      { name: "DAX", evidence: "Measures and calculations for Power BI reporting." },
      { name: "MongoDB", evidence: "Part of my working database stack, with Oracle Database." },
    ],
  },
  {
    name: "Research & AI",
    skills: [
      { name: "Conversational AI in BI", evidence: "Dahish, F. Y. (2024). The Impact of Conversational AI on Business Intelligence: Transforming Data Interaction and Decision-Making. Journal for Research on Business and Social Science, 7(8), 1–14." },
      { name: "Decision Support Concepts", evidence: "Management Simulation and Management Insight Engine in this platform's Dashboard Lab (illustrative)." },
    ],
  },
];
