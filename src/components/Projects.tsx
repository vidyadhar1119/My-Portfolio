import { useState } from "react";
import {
  Gamepad2,
  LineChart,
  KanbanSquare,
  ShoppingCart,
  ShieldCheck,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { projects } from "../data/portfolio";

const iconMap: Record<string, LucideIcon> = {
  Gamepad2,
  LineChart,
  KanbanSquare,
  ShoppingCart,
  ShieldCheck,
};

const filters = [
  { label: "All", value: "all" },
  { label: "Games", value: "game" },
  { label: "Apps", value: "app" },
  { label: "Full Stack", value: "fullstack" },
];

export default function Projects() {
  const [active, setActive] = useState("all");

  const filtered = projects.filter(
    (p) => active === "all" || p.category === active,
  );

  return (
    <section className="section projects-section" id="projects">
      <style>{`
        .project-card:hover .project-image {
          transform: scale(1.06);
        }
        .project-card:hover .project-view-link {
          color: var(--primary) !important;
        }
        .project-card:hover .project-view-arrow {
          transform: translateX(3px) translateY(-3px);
        }
      `}</style>

      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">
            My <span className="gradient-text">Projects</span>
          </h2>
        </div>

        {/* Filter tabs */}
        <div
          className="filter-tabs reveal"
          style={{
            display: "flex",
            gap: "12px",
            justifyContent: "center",
            marginBottom: "48px",
          }}
        >
          {filters.map((f) => {
            const isActive = active === f.value;
            return (
              <button
                key={f.value}
                className={`filter-btn ${isActive ? "active" : ""}`}
                onClick={() => setActive(f.value)}
                style={{
                  background: isActive
                    ? "linear-gradient(135deg, var(--primary), var(--secondary))"
                    : "var(--surface2)",
                  color: isActive ? "#080808" : "var(--muted)",
                  border: isActive
                    ? "1px solid transparent"
                    : "1px solid var(--border)",
                  padding: "8px 24px",
                  fontWeight: "600",
                  borderRadius: "50px",
                  cursor: "pointer",
                  transition: "all var(--transition)",
                }}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Project cards grid */}
        <div
          className="projects-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
            gap: "32px",
          }}
        >
          {filtered.map((project) => {
            const Icon = iconMap[project.iconName];
            const url = project.comingSoon
              ? undefined
              : project.liveUrl || "https://google.com";

            return (
              <a
                key={project.id}
                href={url}
                target={url ? "_blank" : undefined}
                rel="noopener noreferrer"
                className={`project-card reveal ${project.comingSoon ? " coming-soon-card" : ""}`}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  padding: 0,
                  textDecoration: "none",
                  color: "inherit",
                  height:
                    "490px" /* FIXED: Forces every single card to be completely uniform in height */,
                  cursor: project.comingSoon ? "default" : "pointer",
                }}
                onClick={
                  project.comingSoon ? (e) => e.preventDefault() : undefined
                }
              >
                {/* 1. THUMBNAIL PREVIEW */}
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: "230px",
                    overflow: "hidden",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <img
                    className="project-image"
                    src={
                      project.imageUrl ||
                      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80"
                    }
                    alt={project.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition:
                        "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(to top, var(--bg), transparent 70%)",
                    }}
                  />
                </div>

                {/* 2. CARD CONTENT */}
                <div
                  style={{
                    padding: "24px",
                    display: "flex",
                    flexDirection: "column",
                    flex: 1,
                  }}
                >
                  {/* Title block */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      marginBottom: "14px",
                    }}
                  >
                    <div
                      style={{
                        width: "34px",
                        height: "34px",
                        borderRadius: "10px",
                        background: "rgba(167, 139, 250, 0.08)",
                        color: "var(--primary)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {Icon && <Icon size={16} />}
                    </div>
                    <h3
                      className="project-name"
                      style={{
                        margin: 0,
                        fontSize: "1.15rem",
                        fontWeight: "600",
                      }}
                    >
                      {project.name}
                    </h3>
                  </div>

                  {/* FIXED: Strictly clamped to 2 lines maximum with uniform height allocation */}
                  <p
                    className="project-desc"
                    style={{
                      margin: "0 0 16px 0",
                      fontSize: "0.88rem",
                      color: "var(--muted)",
                      lineHeight: "1.6",
                      height: "44px" /* Allocates exactly two lines of space */,
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {project.description}
                  </p>

                  {/* FIXED: Keeps tag rows perfectly consistent even if a project has fewer tags */}
                  <div
                    className="project-tags"
                    style={{
                      display: "flex",
                      gap: "6px",
                      flexWrap: "wrap",
                      minHeight: "28px",
                      marginBottom: "16px",
                    }}
                  >
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        className="tag"
                        key={tag}
                        style={{ fontSize: "0.75rem", padding: "4px 10px" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* 3. CARD FOOTER: Hard-anchored to the bottom border */}
                  <div
                    style={{
                      marginTop: "auto",
                      paddingTop: "16px",
                      borderTop: "1px solid var(--border)",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    {project.comingSoon ? (
                      <span className="coming-soon-badge">Coming Soon</span>
                    ) : (
                      <span
                        className="project-view-link"
                        style={{
                          fontSize: "0.85rem",
                          fontWeight: "600",
                          color: "var(--muted)",
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                          transition: "color 0.3s ease",
                        }}
                      >
                        View Project{" "}
                        <ArrowUpRight
                          className="project-view-arrow"
                          size={15}
                          style={{ transition: "transform 0.3s ease" }}
                        />
                      </span>
                    )}
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
