import { Link } from "react-router-dom";
import { ArrowRight, MonitorSmartphone, Zap } from "lucide-react";
import { motion } from "framer-motion";
import PageShell from "../layout/PageShell";

const projects = [
  {
    title: "HVAC Business Website",
    description: "Clean, modern layout designed to increase service inquiries.",
    image: "/images/project1.jpg",
    link: "https://example.com",
  },
  {
    title: "Restaurant Landing Page",
    description: "High-conversion landing page focused on bookings.",
    image: "/images/project2.jpg",
    link: "https://example.com",
  },
  {
    title: "Auto Detailing Site",
    description: "Premium design that builds trust and drives bookings.",
    image: "/images/project3.jpg",
    link: "https://example.com",
  },
];

export default function HomePage() {
  return (
    <PageShell>
      {/* HERO */}
      <section className="hero container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="eyebrow glass hero-badge"
        >
          <Zap size={14} />
          Built to look expensive
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className="hero-title"
        >
          Websites that feel like a flagship product, not a template.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2 }}
          className="hero-text"
        >
          Xile Studios builds premium websites for businesses that want to stand
          out, earn trust fast, and turn attention into real inquiries.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.3 }}
          className="hero-actions"
        >
          <Link to="/contact" className="btn btn-primary">
            Book Your Build
            <ArrowRight size={16} />
          </Link>

          <Link to="/work" className="btn btn-secondary">
            View Recent Work
            <MonitorSmartphone size={16} />
          </Link>
        </motion.div>

        <div className="hero-stats">
          <div className="glass stat-card">
            <h3>Premium UI</h3>
            <p>Polished layouts, glow accents, and motion that feels intentional.</p>
          </div>
          <div className="glass stat-card">
            <h3>Fast Delivery</h3>
            <p>Built for serious launches, not endless waiting and vague updates.</p>
          </div>
          <div className="glass stat-card">
            <h3>Conversion Focus</h3>
            <p>Every section pushes toward trust, action, and contact.</p>
          </div>
        </div>
      </section>

      {/* RECENT WORK */}
      <section className="container page-block">
        <div className="section-intro">
          <span className="eyebrow glass">Recent Work</span>
          <h2 className="section-title">Real builds. Real results.</h2>
          <p className="section-text">
            These are demo builds designed to show how your business could look online.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className="glass project-card"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              whileHover={{ y: -8 }}
            >
              <img
                src={project.image}
                alt={project.title}
                className="project-image"
              />

              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  View Live Site
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}