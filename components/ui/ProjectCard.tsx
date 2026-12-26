import Link from "next/link";
import type { Project } from "@/lib/content/projects";

/** Card that links to the project page; confidential projects have no page, so they don't link. */
export function ProjectCard({ project, style, children }: { project: Project; style?: React.CSSProperties; children: React.ReactNode }) {
  if (project.confidential) return <div className="card" style={style}>{children}</div>;
  return <Link href={`/projects/${project.slug}`} className="card" style={style}>{children}</Link>;
}
