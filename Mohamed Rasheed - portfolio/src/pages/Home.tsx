import { motion } from "framer-motion";
import { GithubOutlined, LinkedinOutlined, MailOutlined, ArrowDownOutlined } from "@ant-design/icons";
import { resumeData } from "../data/resumeData";
import "../styles/Home.css";

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

const letterVariants = {
  hidden: { y: "110%", opacity: 0 },
  show: (i: number) => ({
    y: "0%",
    opacity: 1,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.4 + i * 0.05 },
  }),
};

const nameParts = ["Mohamed", "Rasheed"];

export default function Home() {
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero" id="home">
      {/* Animated background grid */}
      <div className="hero__grid" />

      {/* Floating orbs */}
      <motion.div
        className="hero__orb hero__orb--1"
        animate={{ scale: [1, 1.1, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="hero__orb hero__orb--2"
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
      <motion.div
        className="hero__orb hero__orb--3"
        animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      <div className="hero__content">
        <motion.div variants={containerVariants} initial="hidden" animate="show">
          {/* Tag */}
          <motion.div className="hero__tag" variants={itemVariants}>
            <span className="hero__tag-dot" />
            Available for opportunities
          </motion.div>

          {/* Name with letter animation */}
          <h1 className="hero__name">
            {nameParts.map((word, wi) => (
              <span key={wi} className="hero__name-line">
                {word.split("").map((char, ci) => (
                  <motion.span
                    key={ci}
                    custom={wi * 8 + ci}
                    variants={letterVariants}
                    initial="hidden"
                    animate="show"
                    style={{ display: "inline-block" }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>

          {/* Title */}
          <motion.p className="hero__title" variants={itemVariants}>
            <span>{"< "}</span>
            {resumeData.title}
            <span>{" />"}</span>
          </motion.p>

          {/* Description */}
          <motion.p className="hero__description" variants={itemVariants}>
            {resumeData.profile}
          </motion.p>

          {/* CTA */}
          <motion.div className="hero__cta" variants={itemVariants}>
            <motion.a
              className="btn-primary"
              href="#projects"
              onClick={(e) => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              View My Work
            </motion.a>
            <motion.a
              className="btn-outline"
              href={`mailto:${resumeData.contact.email}`}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <MailOutlined />
              Get In Touch
            </motion.a>
          </motion.div>

          {/* Stats */}
          <motion.div className="hero__stats" variants={itemVariants}>
            {[
              { value: "1.5+", label: "Years Experience" },
              { value: "15+", label: "APIs Built" },
              { value: "3+", label: "Projects Shipped" },
              { value: "3", label: "Cloud Platforms" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 + i * 0.1, duration: 0.5 }}
              >
                <div className="hero__stat-value">{stat.value}</div>
                <div className="hero__stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Social links */}
        <motion.div
          style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
        >
          {[
            { icon: <GithubOutlined />, href: resumeData.contact.github, label: "GitHub" },
            { icon: <LinkedinOutlined />, href: resumeData.contact.linkedin, label: "LinkedIn" },
            { icon: <MailOutlined />, href: `mailto:${resumeData.contact.email}`, label: "Email" },
          ].map((item, i) => (
            <motion.a
              key={i}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 40,
                height: 40,
                borderRadius: 10,
                border: "1px solid var(--border)",
                background: "var(--bg-card)",
                color: "var(--text-secondary)",
                fontSize: "1rem",
                textDecoration: "none",
                transition: "all 0.3s ease",
              }}
              whileHover={{
                scale: 1.1,
                borderColor: "var(--accent)",
                color: "var(--accent)",
                y: -3,
              }}
              whileTap={{ scale: 0.9 }}
            >
              {item.icon}
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        className="hero__scroll"
        onClick={scrollToAbout}
        style={{ background: "none", border: "none", cursor: "pointer" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <div className="hero__scroll-line" />
        <ArrowDownOutlined />
        <span>scroll</span>
      </motion.button>
    </section>
  );
}
