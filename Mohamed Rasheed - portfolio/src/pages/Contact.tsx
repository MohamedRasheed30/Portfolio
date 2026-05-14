import { motion } from "framer-motion";
import {
  MailOutlined,
  GithubOutlined,
  LinkedinOutlined,
  PhoneOutlined,
} from "@ant-design/icons";
import { resumeData } from "../data/resumeData";
import "../styles/Contact.css";

const contactLinks = [
  {
    icon: <MailOutlined />,
    label: resumeData.contact.email,
    href: `mailto:${resumeData.contact.email}`,
  },
  {
    icon: <PhoneOutlined />,
    label: resumeData.contact.phone,
    href: `tel:${resumeData.contact.phone}`,
  },
  {
    icon: <GithubOutlined />,
    label: "GitHub",
    href: resumeData.contact.github,
  },
  {
    icon: <LinkedinOutlined />,
    label: "LinkedIn",
    href: resumeData.contact.linkedin,
  },
];

export default function Contact() {
  return (
    <>
      <section className="contact" id="contact">
        <div className="contact__bg" />
        <div className="container">
          <div className="contact__inner">
            {/* Section tag */}
            <motion.div
              className="section-tag"
              style={{ justifyContent: "center" }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Contact
            </motion.div>

            {/* Title */}
            <motion.h2
              className="section-title"
              style={{ textAlign: "center" }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Let's build something{" "}
              <span className="gradient-text">great together</span>
            </motion.h2>

            {/* Subtitle */}
            <motion.p
              className="contact__subtitle"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              I'm open to full-time roles, freelance projects, and collaborations.
              Whether you have a specific need or just want to connect — my inbox
              is always open.
            </motion.p>

            {/* Links */}
            <motion.div
              className="contact__links"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {contactLinks.map((link, i) => (
                <motion.a
                  key={i}
                  className="contact-link"
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.04, y: -4 }}
                  whileTap={{ scale: 0.96 }}
                >
                  <span className="contact-link__icon">{link.icon}</span>
                  {link.label}
                </motion.a>
              ))}
            </motion.div>

            {/* Big CTA */}
            <motion.a
              href={`mailto:${resumeData.contact.email}`}
              className="btn-primary"
              style={{ fontSize: "1rem", padding: "1rem 2.5rem" }}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.97 }}
            >
              <MailOutlined />
              Send a Message
            </motion.a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Crafted with ❤️ by <span>Mohamed Rasheed M</span> · Built with React,
          Vite &amp; Framer Motion
        </motion.p>
      </footer>
    </>
  );
}
