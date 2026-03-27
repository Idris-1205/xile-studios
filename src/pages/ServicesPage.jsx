import { motion } from "framer-motion";
import { ArrowRight, Check, Code2, Globe, Layers3, Rocket } from "lucide-react";
import { Link } from "react-router-dom";
import PageShell from "../layout/PageShell";

const services = [
  {
    icon: Rocket,
    title: "Landing Pages",
    price: "Starting at $499",
    text: "Fast, sharp, conversion-focused pages for offers, ads, and launches.",
    features: [
      "Custom premium layout",
      "Mobile-first responsive design",
      "Lead form integration",
      "Smooth scroll animations",
    ],
  },
  {
    icon: Globe,
    title: "Business Websites",
    price: "Starting at $999",
    text: "Professional multi-page websites that make your business look expensive.",
    features: [
      "Up to 5 custom pages",
      "Brand-focused UI design",
      "Inquiry form and CTA system",
      "Premium motion effects",
    ],
  },
  {
    icon: Code2,
    title: "Custom Builds",
    price: "Starting at $1,799",
    text: "Advanced front-end experiences for brands that want something different.",
    features: [
      "Custom animations and interactions",
      "Bespoke layout system",
      "Advanced component design",
      "High-end visual polish",
    ],
  },
  {
    icon: Layers3,
    title: "Website Redesigns",
    price: "Starting at $799",
    text: "Turn outdated websites into modern client magnets.",
    features: [
      "Modern UI refresh",
      "Stronger conversion flow",
      "Better mobile experience",
      "Cleaner branding",
    ],
  },
];

const packages = [
  {
    name: "Starter",
    price: "$499",
    description: "A clean launch package for solo businesses and simple offers.",
    items: ["1-page custom site", "Responsive design", "Contact form", "Basic animations"],
    highlight: false,
    selectedService: "Landing Pages",
    selectedBudget: "$500-$1,000",
  },
  {
    name: "Premium",
    price: "$999",
    description: "The main offer. Best balance of polish, features, and trust-building.",
    items: ["Up to 5 pages", "Premium motion design", "Inquiry system", "Strong conversion layout"],
    highlight: true,
    selectedService: "Business Websites",
    selectedBudget: "$500-$1,000",
  },
  {
    name: "Elite",
    price: "$1,799+",
    description: "For brands that want custom interactions and a stronger online presence.",
    items: ["Advanced custom UI", "Complex sections", "High-end polish", "Priority support"],
    highlight: false,
    selectedService: "Custom Builds",
    selectedBudget: "$1,000-$2,000",
  },
];

export default function ServicesPage() {
  return (
    <PageShell>
      <section className="container page-block">
        <div className="section-intro">
          <span className="eyebrow glass">Services</span>
          <h1 className="section-title">Premium service offers, built to be chosen.</h1>
          <p className="section-text">
            Clear offers. Strong presentation. High-end feel. This page is where your
            client starts picturing their business leveled up.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.title}
                className="glass service-card"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                whileHover={{ y: -8 }}
              >
                <div className="service-icon-wrap">
                  <Icon size={24} />
                </div>

                <h2>{service.title}</h2>
                <p className="service-price">{service.price}</p>
                <p className="service-text">{service.text}</p>

                <div className="service-feature-list">
                  {service.features.map((item) => (
                    <div className="service-feature" key={item}>
                      <Check size={16} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="btn btn-secondary service-btn"
                >
                  Select this service
                  <ArrowRight size={16} />
                </Link>
              </motion.article>
            );
          })}
        </div>

        <div className="pricing-wrap">
          <div className="section-intro">
            <span className="eyebrow glass">Pricing</span>
            <h2 className="section-title">Simple pricing. Premium positioning.</h2>
            <p className="section-text">
              You can tweak prices later. Right now the goal is to make the offer feel
              clear, structured, and worth the money.
            </p>
          </div>

          <div className="pricing-grid">
            {packages.map((pkg, index) => (
              <motion.article
                key={pkg.name}
                className={pkg.highlight ? "glass pricing-card pricing-card-featured" : "glass pricing-card"}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                whileHover={{ y: -8 }}
              >
                {pkg.highlight && <div className="pricing-badge">Most Popular</div>}

                <span className="pricing-name">{pkg.name}</span>
                <h3 className="pricing-price">{pkg.price}</h3>
                <p className="pricing-description">{pkg.description}</p>

                <div className="pricing-items">
                  {pkg.items.map((item) => (
                    <div className="service-feature" key={item}>
                      <Check size={16} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <Link
                  to={`/contact?service=${encodeURIComponent(pkg.selectedService)}&budget=${encodeURIComponent(pkg.selectedBudget)}`}
                  className="btn btn-primary pricing-btn"
                >
                  Get Started
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}