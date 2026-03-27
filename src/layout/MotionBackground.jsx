import { motion } from "framer-motion";

export default function MotionBackground() {
  return (
    <div className="motion-bg" aria-hidden="true">
      <motion.div
        className="orb orb-a"
        animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
      />
      <motion.div
        className="orb orb-b"
        animate={{ x: [0, -50, 0], y: [0, 35, 0] }}
        transition={{ duration: 14, repeat: Infinity }}
      />
      <motion.div
        className="orb orb-c"
        animate={{ x: [0, 35, 0], y: [0, 45, 0] }}
        transition={{ duration: 16, repeat: Infinity }}
      />
      <div className="grid-overlay" />
    </div>
  );
}