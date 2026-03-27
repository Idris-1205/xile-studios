import Navbar from "./Navbar";
import Footer from "./Footer";
import MotionBackground from "./MotionBackground";

export default function PageShell({ children }) {
  return (
    <div className="site-shell">
      <MotionBackground />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}