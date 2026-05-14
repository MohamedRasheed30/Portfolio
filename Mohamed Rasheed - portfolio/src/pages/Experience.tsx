import { motion } from "framer-motion";
import { resumeData } from "../data/resumeData";
import "../styles/About.css";

export default function Experience() {
  return (
    <section style={{ padding: "7rem 0" }} id="experience">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-tag">Work History</div>
          <h2 className="section-title">
            Professional <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        {/* Experience Cards */}
        <div style={{ display: "grid", gap: "2rem" }}>
          {resumeData.experience.map((exp, i) => (
            <motion.div
              key={i}
              className="experience-card"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.12 }}
              whileHover={{ scale: 1.01 }}
            >
              {/* Animated border glow */}
              <motion.div
                style={{
                  position: "absolute",
                  inset: -1,
                  borderRadius: 17,
                  background: "linear-gradient(135deg, var(--accent), var(--accent-purple))",
                  opacity: 0,
                  zIndex: 0,
                  transition: "opacity 0.3s ease",
                }}
                whileHover={{ opacity: 0.08 }}
              />

              <div style={{ position: "relative", zIndex: 1 }}>
                <div className="experience-card__header">
                  <div>
                    <div className="experience-card__role">{exp.role}</div>
                    <div className="experience-card__company">@ {exp.company}</div>
                  </div>
                  <motion.div
                    className="experience-card__period"
                    animate={{
                      borderColor: ["var(--border)", "var(--accent)", "var(--border)"],
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    {exp.period}
                  </motion.div>
                </div>

                <ul className="experience-card__list">
                  {exp.points.map((point, pi) => (
                    <motion.li
                      key={pi}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + pi * 0.07 }}
                    >
                      {point}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Timeline visual */}
        <motion.div
          style={{
            marginTop: "4rem",
            padding: "2rem",
            border: "1px solid var(--border)",
            borderRadius: 16,
            background: "var(--bg-card)",
            display: "flex",
            alignItems: "center",
            gap: "2rem",
            flexWrap: "wrap",
          }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <div
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.72rem",
                color: "var(--accent)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginBottom: "0.5rem",
              }}
            >
              Career Timeline
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0",
                flexWrap: "wrap",
              }}
            >
              {[
                { year: "2020", label: "Started B.Tech" },
                { year: "2024", label: "Graduated" },
                { year: "Mar 2024", label: "Cloud Garage" },
                { year: "Now", label: "Growing →" },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center" }}>
                  <motion.div
                    style={{
                      textAlign: "center",
                      padding: "0.5rem 1rem",
                    }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                  >
                    <div
                      style={{
                        fontFamily: "'DM Mono', monospace",
                        fontSize: "0.85rem",
                        fontWeight: 600,
                        color: i === 3 ? "var(--accent)" : "var(--text-primary)",
                      }}
                    >
                      {item.year}
                    </div>
                    <div
                      style={{
                        fontSize: "0.72rem",
                        color: "var(--text-muted)",
                        marginTop: "0.25rem",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item.label}
                    </div>
                  </motion.div>
                  {i < 3 && (
                    <motion.div
                      style={{
                        width: "40px",
                        height: "1px",
                        background: "linear-gradient(90deg, var(--border), var(--accent))",
                        flexShrink: 0,
                      }}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15 + 0.1 }}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
