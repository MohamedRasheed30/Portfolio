import { motion } from "framer-motion";
import { Tag } from "antd";
import {
  BookOutlined,
  CodeOutlined,
  DatabaseOutlined,
  ToolOutlined,
  BulbOutlined,
  TrophyOutlined,
} from "@ant-design/icons";
import { resumeData } from "../data/resumeData";
import "../styles/About.css";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.12 },
  }),
};

const skillIcons: Record<string, React.ReactNode> = {
  Frontend: <CodeOutlined />,
  Backend: <BulbOutlined />,
  Database: <DatabaseOutlined />,
  Tools: <ToolOutlined />,
  Concepts: <TrophyOutlined />,
};

const skillColors: Record<string, string> = {
  Frontend: "#00d4ff",
  Backend: "#ff6b35",
  Database: "#a855f7",
  Tools: "#22c55e",
  Concepts: "#f59e0b",
};

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-tag">About Me</div>
          <h2 className="section-title">
            Building things that <span className="gradient-text">matter</span>
          </h2>
        </motion.div>

        {/* About Grid */}
        <div className="about__grid">
          {/* Left: Text + Highlights */}
          <motion.div
            className="about__text"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p>
              I'm a <strong style={{ color: "var(--accent)" }}>Full Stack Engineer</strong> with
              1.5+ years of hands-on experience crafting scalable backend systems and modern
              frontends. My core stack revolves around Python, FastAPI, and PostgreSQL — but I'm
              comfortable across the full development spectrum.
            </p>
            <p>
              I love architecting RESTful APIs, optimizing databases, and ensuring seamless
              real-time data flows between services. Every system I build is designed with
              performance, reliability, and maintainability in mind.
            </p>
            <p>
              Currently working at <strong style={{ color: "var(--accent)" }}>Cloud Garage LLP</strong>,
              where I've shipped multiple client projects spanning matrimony platforms,
              centralized integration systems, and cloud infrastructure automation.
            </p>

            {/* Highlights */}
            {[
              {
                icon: "🎓",
                title: "B.Tech – Information Technology",
                sub: "AL-Ameen Engineering College • CGPA: 7.80",
              },
              {
                icon: "🏢",
                title: "Full Stack Engineer @ Cloud Garage LLP",
                sub: "Nov 2024 – Present • Python, FastAPI, React",
              },
              {
                icon: "📍",
                title: "Tamil Nadu, India",
                sub: "Open to remote & relocation",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="about__highlight"
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                whileHover={{ x: 6 }}
              >
                <span className="about__highlight-icon">{item.icon}</span>
                <div className="about__highlight-text">
                  <strong>{item.title}</strong>
                  <span>{item.sub}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Right: Skills */}
          <div className="skills__grid">
            {Object.entries(resumeData.skills).map(([category, tags], i) => (
              <motion.div
                key={category}
                className="skill-category"
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                style={{
                  // @ts-ignore
                  "--card-accent": skillColors[category],
                }}
              >
                <div
                  className="skill-category__name"
                  style={{ color: skillColors[category] }}
                >
                  {skillIcons[category]} &nbsp;{category}
                </div>
                <div className="skill-category__tags">
                  {tags.map((tag) => (
                    <motion.span
                      key={tag}
                      className="skill-tag"
                      whileHover={{ scale: 1.08, y: -2 }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education Section */}
        <motion.div
          style={{ marginTop: "5rem" }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="section-tag" style={{ marginBottom: "2rem" }}>
            Education
          </div>
          <motion.div
            className="education-card"
            whileHover={{ scale: 1.01 }}
          >
            <div className="education-card__icon">
              <BookOutlined style={{ color: "var(--accent)", fontSize: "1.3rem" }} />
            </div>
            <div>
              <div className="education-card__degree">
                {resumeData.education.degree}
              </div>
              <div className="education-card__institution">
                {resumeData.education.institution}
              </div>
              <div className="education-card__meta">
                <span>📅 {resumeData.education.year}</span>
                <span>⭐ CGPA: {resumeData.education.cgpa}</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
