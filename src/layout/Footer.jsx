import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <div className="brand brand-wrap footer-brand">
            <img src="/images/xile-logo.jpg" alt="Xile Studios Logo" className="brand-logo" />
            <span className="brand-text">Xile Studios</span>
          </div>
          <p className="muted footer-copy">
            Premium websites built to look sharp, earn trust, and convert attention into leads.
          </p>
        </div>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/work">Recent Work</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}