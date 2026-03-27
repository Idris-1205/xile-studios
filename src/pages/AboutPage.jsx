import { motion } from "framer-motion";
import { CheckCircle2, Sparkles, Zap } from "lucide-react";
import PageShell from "../layout/PageShell";

const pillars = [
  {
    title: "Premium Visuals",
    text: "Clean layouts, strong spacing, modern typography, and motion that makes the brand feel more expensive.",
  },
  {
    title: "Conversion Focus",
    text: "Every section is built to guide attention, create trust, and push visitors toward taking action.",
  },
  {
    title: "Fast Delivery",
    text: "The goal is simple: get businesses online with something polished, functional, and ready to impress.",
  },
];

const points = [
  "Custom designs built to feel modern and premium",
  "Mobile-first layouts that look sharp on every device",
  "Clean, clear structure that makes businesses easier to trust",
  "Lead-focused contact flows that turn traffic into inquiries",
];

export default function AboutPage() {
  return (
    <PageShell>
      <section className="container page-block about-hero">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="section-intro"
        >
          <span className="eyebrow glass">About Xile Studios</span>
          <h1 className="section-title">
            Built to make businesses look sharper, stronger, and harder to ignore.
          </h1>
          <p className="section-text">
            Xile Studios creates premium websites for businesses that want more than
            just an online presence. The goal is to build websites that look modern,
            earn trust fast, and make the business feel more valuable from the first
            second.
          </p>
        </motion.div>

        <div className="about-hero-grid">
          <motion.div
            className="glass about-main-card"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
          >
            <div className="about-main-icon">
              <Sparkles size={22} />
            </div>
            <h2>Not just websites. Better first impressions.</h2>
            <p>
              A business can lose trust in seconds if its website looks outdated,
              confusing, or cheap. Xile Studios focuses on clean visual authority,
              better structure, and premium presentation so brands feel more legit the
              moment someone lands on the page.
            </p>
          </motion.div>

          <motion.div
            className="glass about-side-card"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
          >
            <div className="about-main-icon">
              <Zap size={22} />
            </div>
            <h3>Why it matters</h3>
            <p>
              A strong website helps businesses look established, attract better leads,
              and justify higher prices without saying a word.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="container page-block">
        <div className="section-intro">
          <span className="eyebrow glass">What drives the work</span>
          <h2 className="section-title">Three pillars behind every build.</h2>
        </div>

        <div className="about-pillars-grid">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              className="glass about-pillar-card"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              whileHover={{ y: -8 }}
            >
              <h3>{pillar.title}</h3>
              <p>{pillar.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="container page-block about-proof-block">
        <div className="glass about-proof-card">
          <div className="section-intro">
            <span className="eyebrow glass">What you get</span>
            <h2 className="section-title">Built for brands that want the premium lane.</h2>
            <p className="section-text">
              Every project is shaped around clarity, trust, and stronger presentation.
              The result is a site that feels intentional instead of thrown together.
            </p>
          </div>

          <div className="about-points-grid">
            {points.map((point) => (
              <div key={point} className="about-point">
                <CheckCircle2 size={18} />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}