import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Send } from "lucide-react";
import PageShell from "../layout/PageShell";

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const selectedServiceFromUrl = searchParams.get("service") || "";
  const selectedBudgetFromUrl = searchParams.get("budget") || "";

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    budget: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      service: selectedServiceFromUrl || prev.service,
      budget: selectedBudgetFromUrl || prev.budget,
    }));
  }, [selectedServiceFromUrl, selectedBudgetFromUrl]);

  function validate() {
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = "Please enter your full name.";
    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email.";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!form.phone.trim()) nextErrors.phone = "Please enter your phone number.";
    if (!form.company.trim()) nextErrors.company = "Please enter your business name.";
    if (!form.service.trim()) nextErrors.service = "Please select a service.";
    if (!form.budget.trim()) nextErrors.budget = "Please choose a budget range.";

    if (!form.message.trim()) {
      nextErrors.message = "Please describe what you need.";
    } else if (form.message.trim().length < 20) {
      nextErrors.message = "Give a little more detail so the inquiry is useful.";
    }

    return nextErrors;
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSubmitted(false);
  }

  async function handleSubmit(event) {
  event.preventDefault();

  const nextErrors = validate();
  setErrors(nextErrors);

  if (Object.keys(nextErrors).length > 0) return;

  setSending(true);
  setSubmitted(false);

  try {
    const response = await fetch("/.netlify/functions/send-inquiry", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Failed to send inquiry");
    }

    setSubmitted(true);
    setForm({
      name: "",
      email: "",
      phone: "",
      company: "",
      service: selectedServiceFromUrl || "",
      budget: selectedBudgetFromUrl || "",
      message: "",
    });
  } catch (error) {
    console.error(error);
    alert("Something went wrong. Please try again.");
  } finally {
    setSending(false);
  }
}

  return (
    <PageShell>
      <section className="container page-block contact-page">
        <div className="contact-info-wrap">
          <motion.div
            className="glass contact-info-card"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="eyebrow glass">Contact</span>
            <h1 className="section-title">Start your next build here.</h1>
            <p className="section-text">
              This form is built to filter serious leads, collect useful project
              details, and keep your workflow clean. Later we’ll connect it to
              your custom email flow.
            </p>

            <div className="contact-info-list">
              <div className="contact-info-item">
                <Mail size={18} />
                <div>
                  <h3>Custom email ready</h3>
                  <p>We’ll connect this to your domain email and backend setup later.</p>
                </div>
              </div>

              <div className="contact-info-item">
                <Send size={18} />
                <div>
                  <h3>Lead capture built in</h3>
                  <p>The form validates inputs and uses a sending state to reduce spam.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          className="glass contact-form-card"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <div className="form-grid">
            <div>
              <label className="field-label">Full Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="field-input"
              />
              {errors.name && <p className="field-error">{errors.name}</p>}
            </div>

            <div>
              <label className="field-label">Email Address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="field-input"
              />
              {errors.email && <p className="field-error">{errors.email}</p>}
            </div>

            <div>
              <label className="field-label">Phone Number</label>
              <input
                type="text"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className="field-input"
              />
              {errors.phone && <p className="field-error">{errors.phone}</p>}
            </div>

            <div>
              <label className="field-label">Business Name</label>
              <input
                type="text"
                name="company"
                value={form.company}
                onChange={handleChange}
                className="field-input"
              />
              {errors.company && <p className="field-error">{errors.company}</p>}
            </div>

            <div>
              <label className="field-label">Selected Service</label>
              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                className="field-input"
              >
                <option value="">Select a service</option>
                <option value="Landing Pages">Landing Pages</option>
                <option value="Business Websites">Business Websites</option>
                <option value="Custom Builds">Custom Builds</option>
                <option value="Website Redesigns">Website Redesigns</option>
              </select>
              {errors.service && <p className="field-error">{errors.service}</p>}
            </div>

            <div>
              <label className="field-label">Budget Range</label>
              <select
                name="budget"
                value={form.budget}
                onChange={handleChange}
                className="field-input"
              >
                <option value="">Select a range</option>
                <option value="$500-$1,000">$500-$1,000</option>
                <option value="$1,000-$2,000">$1,000-$2,000</option>
                <option value="$2,000-$5,000">$2,000-$5,000</option>
                <option value="$5,000+">$5,000+</option>
              </select>
              {errors.budget && <p className="field-error">{errors.budget}</p>}
            </div>
          </div>

          <div className="field-wrap">
            <label className="field-label">Project Details</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows="7"
              className="field-input textarea"
            />
            {errors.message && <p className="field-error">{errors.message}</p>}
          </div>

          <div className="contact-submit-row">
            <p className="muted">Tell us enough so the first reply can actually help.</p>

            <button
              type="submit"
              disabled={sending}
              className={sending ? "btn contact-submit-disabled" : "btn btn-primary"}
            >
              {sending ? "Sending..." : "Submit Inquiry"}
              <Send size={16} />
            </button>
          </div>

          {submitted && (
            <div className="success-box">
              Inquiry drafted successfully. Next step is connecting this form to your
              real email endpoint.
            </div>
          )}
        </motion.form>
      </section>
    </PageShell>
  );
}