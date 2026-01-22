import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="hero">
      {/* Animated Background Blobs */}
      <div style={bgContainer}>
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            x: mousePosition.x,
            y: mousePosition.y
          }}
          transition={{ duration: 20, repeat: Infinity }}
          style={blob1}
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
            x: -mousePosition.x,
            y: -mousePosition.y
          }}
          transition={{ duration: 25, repeat: Infinity }}
          style={blob2}
        />
      </div>

      <div className="container hero-grid">
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            style={statusBadge}
          >
            <span style={statusDot} />
            <span style={statusText}>Available for new opportunities</span>
          </motion.div>

          <h1>
            Hi, I'm <span>Aman</span>
          </h1>

          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={subtitle}
          >
            Frontend Engineer
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            style={description}
          >
            I craft exceptional digital experiences with React and modern JavaScript.
            Every pixel matters, every interaction counts.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            style={buttonGroup}
          >
            <a href="#projects" className="btn" style={primaryBtn}>
              View Projects →
            </a>
            <a href="#contact" className="btn" style={secondaryBtn}>
              Get in Touch
            </a>
          </motion.div>

          {/* Tech Stack Pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            style={techStack}
          >
            {["React", "TypeScript", "Node.js", "Tailwind"].map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + i * 0.1 }}
                whileHover={{ scale: 1.1, y: -2 }}
                style={techPill}
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT VISUAL CARD */}
        <motion.div
          className="hero-card"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          style={heroCard}
        >
          {/* Gradient Overlay */}
          <div style={cardGradient} />

          <h3 style={cardTitle}>Core Focus</h3>

          <ul style={focusList}>
            {[
              { icon: "⚡", text: "Performance-First Architecture", color: "#fbbf24" },
              { icon: "🎨", text: "Pixel-Perfect UI Design", color: "#a78bfa" },
              { icon: "🚀", text: "Scalable React Systems", color: "#60a5fa" },
              { icon: "🧠", text: "Product-Minded Engineering", color: "#34d399" }
            ].map((item, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                whileHover={{ x: 10, scale: 1.02 }}
                style={focusItem}
              >
                <span style={itemIcon}>{item.icon}</span>
                <span style={{ ...itemText, color: item.color }}>{item.text}</span>
              </motion.li>
            ))}
          </ul>

          {/* Floating decorative elements */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            style={floatingElement1}
          />
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            style={floatingElement2}
          />
        </motion.div>
      </div>
    </section>
  );
}

// Styles
const bgContainer = {
  position: "absolute",
  inset: 0,
  overflow: "hidden",
  zIndex: 0,
  pointerEvents: "none"
};

const blob1 = {
  position: "absolute",
  top: "25%",
  left: "-8%",
  width: "400px",
  height: "400px",
  background: "radial-gradient(circle, rgba(59, 130, 246, 0.15), transparent 70%)",
  borderRadius: "50%",
  filter: "blur(60px)"
};

const blob2 = {
  position: "absolute",
  bottom: "25%",
  right: "-8%",
  width: "500px",
  height: "500px",
  background: "radial-gradient(circle, rgba(139, 92, 246, 0.15), transparent 70%)",
  borderRadius: "50%",
  filter: "blur(60px)"
};

const statusBadge = {
  display: "inline-flex",
  alignItems: "center",
  gap: "8px",
  padding: "8px 16px",
  background: "rgba(59, 130, 246, 0.1)",
  border: "1px solid rgba(59, 130, 246, 0.2)",
  borderRadius: "50px",
  marginBottom: "24px"
};

const statusDot = {
  width: "8px",
  height: "8px",
  background: "#3b82f6",
  borderRadius: "50%",
  animation: "pulse 2s infinite"
};

const statusText = {
  fontSize: "13px",
  color: "#60a5fa",
  fontWeight: "500"
};

const subtitle = {
  marginTop: "12px",
  fontSize: "28px",
  background: "linear-gradient(135deg, #a5b4fc, #c7d2fe)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: "300",
  letterSpacing: "1px"
};

const description = {
  marginTop: "24px",
  fontSize: "19px",
  lineHeight: "1.7",
  color: "#cbd5e1",
  maxWidth: "540px"
};

const buttonGroup = {
  display: "flex",
  gap: "16px",
  marginTop: "40px",
  flexWrap: "wrap"
};

const primaryBtn = {
  background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
  padding: "16px 36px",
  fontSize: "16px",
  boxShadow: "0 10px 30px rgba(59, 130, 246, 0.3)",
  position: "relative",
  overflow: "hidden"
};

const secondaryBtn = {
  background: "transparent",
  border: "2px solid #334155",
  color: "#e5e7eb",
  padding: "14px 34px",
  fontSize: "16px",
  transition: "all 0.3s ease"
};

const techStack = {
  display: "flex",
  gap: "12px",
  marginTop: "36px",
  flexWrap: "wrap"
};

const techPill = {
  padding: "8px 16px",
  background: "rgba(30, 41, 59, 0.6)",
  border: "1px solid #334155",
  borderRadius: "20px",
  fontSize: "13px",
  color: "#94a3b8",
  fontWeight: "500",
  cursor: "default",
  transition: "all 0.3s ease"
};

const heroCard = {
  position: "relative",
  background: "linear-gradient(135deg, rgba(15, 23, 42, 0.8), rgba(30, 41, 59, 0.6))",
  backdropFilter: "blur(10px)",
  border: "1px solid rgba(51, 65, 85, 0.5)",
  borderRadius: "24px",
  padding: "40px",
  overflow: "hidden",
  boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)"
};

const cardGradient = {
  position: "absolute",
  inset: 0,
  background: "radial-gradient(circle at top right, rgba(59, 130, 246, 0.1), transparent 60%)",
  pointerEvents: "none"
};

const cardTitle = {
  fontSize: "24px",
  marginBottom: "24px",
  color: "#f1f5f9",
  position: "relative",
  zIndex: 1
};

const focusList = {
  listStyle: "none",
  padding: 0,
  position: "relative",
  zIndex: 1
};

const focusItem = {
  display: "flex",
  alignItems: "center",
  gap: "16px",
  padding: "16px",
  background: "rgba(15, 23, 42, 0.4)",
  border: "1px solid rgba(51, 65, 85, 0.3)",
  borderRadius: "12px",
  marginBottom: "12px",
  transition: "all 0.3s ease",
  cursor: "default"
};

const itemIcon = {
  fontSize: "28px",
  flexShrink: 0
};

const itemText = {
  fontSize: "16px",
  fontWeight: "600",
  letterSpacing: "0.3px"
};

const floatingElement1 = {
  position: "absolute",
  top: "-24px",
  right: "-24px",
  width: "100px",
  height: "100px",
  background: "linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(139, 92, 246, 0.2))",
  borderRadius: "20px",
  filter: "blur(40px)",
  pointerEvents: "none"
};

const floatingElement2 = {
  position: "absolute",
  bottom: "-24px",
  left: "-24px",
  width: "120px",
  height: "120px",
  background: "linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(236, 72, 153, 0.2))",
  borderRadius: "20px",
  filter: "blur(40px)",
  pointerEvents: "none"
};