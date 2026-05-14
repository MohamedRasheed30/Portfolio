import { motion } from "framer-motion";
import { resumeData } from "../data/resumeData";
import "../styles/Projects.css";

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-tag">Portfolio</div>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
        </motion.div>

        {/* Projects Grid */}
        <div className="projects__grid">
          {resumeData.projects.map((project, i) => (
            <motion.div
              key={i}
              className="project-card"
              style={{
                // @ts-ignore
                "--card-accent": project.color,
                "--card-glow": `${project.color}15`,
              }}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
                delay: i * 0.15,
              }}
              whileHover={{ y: -6 }}
            >
              {/* Glow */}
              <div className="project-card__glow" />

              {/* Number watermark */}
              <div className="project-card__number">
                {String(i + 1).padStart(2, "0")}
              </div>

              {/* Header */}
              <div className="project-card__header">
                <div className="project-card__meta">
                  <span
                    className="project-card__tag"
                    style={{
                      borderColor: project.color,
                      color: project.color,
                    }}
                  >
                    {project.tag}
                  </span>
                  <div className="project-card__name">{project.name}</div>
                  <div className="project-card__client">
                    Client: {project.client}
                  </div>
                </div>
                <motion.div
                  className="project-card__period"
                  animate={{
                    borderColor: ["var(--border)", project.color, "var(--border)"],
                  }}
                  transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}
                >
                  {project.period}
                </motion.div>
              </div>

              <div className="project-card__divider" />

              {/* Points */}
              <ul className="project-card__points">
                {project.points.map((point, pi) => (
                  <motion.li
                    key={pi}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + pi * 0.06 }}
                  >
                    <span
                      className="project-card__bullet"
                      style={{ background: project.color }}
                    />
                    {point}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
