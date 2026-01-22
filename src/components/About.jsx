import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

// Counter Animation Component
function AnimatedCounter({ end, duration = 2 }) {
  const [count, setCount] = useState(0);
  const nodeRef = useRef(null);
  const isInView = useInView(nodeRef, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime;
    let animationFrame;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
      
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, end, duration]);

  return <span ref={nodeRef}>{count}</span>;
}

export default function About() {
  const stats = [
    { number: 50, suffix: "+", label: "Projects Completed", icon: "🚀", color: "from-blue-400 to-cyan-400" },
    { number: 5, suffix: "+", label: "Years Experience", icon: "⚡", color: "from-violet-400 to-purple-400" },
    { number: 99, suffix: "%", label: "Client Satisfaction", icon: "⭐", color: "from-pink-400 to-rose-400" },
    { number: 100, suffix: "K+", label: "Lines of Code", icon: "💻", color: "from-green-400 to-emerald-400" }
  ];

  const highlights = [
    { icon: "🎯", text: "Product-focused development approach" },
    { icon: "⚡", text: "Performance optimization expert" },
    { icon: "🎨", text: "Pixel-perfect UI implementation" },
    { icon: "🤝", text: "Strong team collaboration" }
  ];

  return (
    <section id="about" style={section}>
      {/* Background decoration */}
      <div style={bgDecoration}>
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          style={bgBlob1}
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          style={bgBlob2}
        />
      </div>

      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={header}
        >
          <span style={badge}>About Me</span>
          <h2 style={title}>Building Digital Excellence</h2>
          <div style={titleUnderline}>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              style={underlineGradient}
            />
          </div>
        </motion.div>

        {/* Main Content Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={mainCard}
        >
          {/* Gradient overlay */}
          <div style={cardGradient} />

          {/* Profile Image Section (Optional) */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={profileSection}
          >
            <div style={profileImageContainer}>
              <div style={profileImage}>
                <span style={profileEmoji}>👨‍💻</span>
              </div>
              {/* Animated rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                style={profileRing1}
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                style={profileRing2}
              />
            </div>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={description}
          >
            I'm a <strong style={highlight}>frontend developer</strong> passionate about creating 
            exceptional user experiences. With expertise in <strong style={highlight}>React</strong> and 
            modern web technologies, I transform complex problems into elegant, performant solutions. 
            I believe in writing clean, maintainable code that scales—from MVP to millions of users.
          </motion.p>

          {/* Highlights Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            style={highlightsGrid}
          >
            {highlights.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 + i * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                style={highlightCard}
              >
                <span style={highlightIcon}>{item.icon}</span>
                <span style={highlightText}>{item.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={statsGrid}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + i * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              style={statCard}
            >
              {/* Card gradient background */}
              <div style={{
                ...statCardGradient,
                background: `linear-gradient(135deg, ${stat.color.split(' ')[1].replace('to-', 'rgba(')}, 0.1), transparent)`
              }} />

              {/* Icon */}
              <motion.div
                whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.2 }}
                transition={{ duration: 0.5 }}
                style={statIcon}
              >
                {stat.icon}
              </motion.div>

              {/* Number */}
              <div style={statNumber}>
                <span style={{
                  ...statNumberText,
                  background: `linear-gradient(135deg, ${stat.color.split(' ').slice(1).join(' ')})`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent"
                }}>
                  <AnimatedCounter end={stat.number} />
                  {stat.suffix}
                </span>
              </div>

              {/* Label */}
              <p style={statLabel}>{stat.label}</p>

              {/* Progress indicator */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.7 + i * 0.1 }}
                style={{
                  ...statProgress,
                  background: `linear-gradient(90deg, ${stat.color.split(' ').slice(1).join(' ')})`
                }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          style={ctaSection}
        >
          <p style={ctaText}>Ready to bring your ideas to life?</p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            style={ctaButton}
          >
            <span>Let's Talk</span>
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

// Styles
const section = {
  padding: "120px 0",
  position: "relative",
  overflow: "hidden"
};

const bgDecoration = {
  position: "absolute",
  inset: 0,
  pointerEvents: "none",
  zIndex: 0
};

const bgBlob1 = {
  position: "absolute",
  top: "10%",
  left: "-10%",
  width: "400px",
  height: "400px",
  background: "radial-gradient(circle, rgba(59, 130, 246, 0.1), transparent 70%)",
  borderRadius: "50%",
  filter: "blur(60px)"
};

const bgBlob2 = {
  position: "absolute",
  bottom: "10%",
  right: "-10%",
  width: "500px",
  height: "500px",
  background: "radial-gradient(circle, rgba(139, 92, 246, 0.1), transparent 70%)",
  borderRadius: "50%",
  filter: "blur(60px)"
};

const header = {
  textAlign: "center",
  marginBottom: "60px",
  position: "relative",
  zIndex: 1
};

const badge = {
  display: "inline-block",
  padding: "8px 20px",
  background: "rgba(59, 130, 246, 0.1)",
  border: "1px solid rgba(59, 130, 246, 0.2)",
  borderRadius: "30px",
  color: "#60a5fa",
  fontSize: "14px",
  fontWeight: "600",
  letterSpacing: "1px",
  textTransform: "uppercase",
  marginBottom: "16px"
};

const title = {
  fontSize: "52px",
  fontWeight: "800",
  color: "#f1f5f9",
  marginBottom: "16px",
  lineHeight: "1.2"
};

const titleUnderline = {
  width: "100px",
  height: "4px",
  margin: "0 auto",
  background: "rgba(51, 65, 85, 0.3)",
  borderRadius: "4px",
  overflow: "hidden"
};

const underlineGradient = {
  height: "100%",
  background: "linear-gradient(90deg, #3b82f6, #8b5cf6)",
  borderRadius: "4px"
};

const mainCard = {
  position: "relative",
  background: "linear-gradient(135deg, rgba(15, 23, 42, 0.8), rgba(30, 41, 59, 0.6))",
  backdropFilter: "blur(10px)",
  border: "1px solid rgba(51, 65, 85, 0.5)",
  borderRadius: "28px",
  padding: "50px",
  marginBottom: "50px",
  maxWidth: "900px",
  margin: "0 auto 50px",
  boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
  overflow: "hidden"
};

const cardGradient = {
  position: "absolute",
  inset: 0,
  background: "radial-gradient(circle at top right, rgba(59, 130, 246, 0.05), transparent 50%)",
  pointerEvents: "none"
};

const profileSection = {
  display: "flex",
  justifyContent: "center",
  marginBottom: "32px"
};

const profileImageContainer = {
  position: "relative",
  width: "140px",
  height: "140px"
};

const profileImage = {
  width: "100%",
  height: "100%",
  background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
  zIndex: 2,
  boxShadow: "0 10px 40px rgba(59, 130, 246, 0.3)"
};

const profileEmoji = {
  fontSize: "64px"
};

const profileRing1 = {
  position: "absolute",
  inset: "-8px",
  border: "2px solid rgba(59, 130, 246, 0.3)",
  borderRadius: "50%",
  borderTopColor: "#3b82f6",
  zIndex: 1
};

const profileRing2 = {
  position: "absolute",
  inset: "-16px",
  border: "2px solid rgba(139, 92, 246, 0.2)",
  borderRadius: "50%",
  borderBottomColor: "#8b5cf6",
  zIndex: 0
};

const description = {
  fontSize: "19px",
  lineHeight: "1.8",
  color: "#cbd5e1",
  textAlign: "center",
  maxWidth: "750px",
  margin: "0 auto 40px",
  position: "relative",
  zIndex: 1
};

const highlight = {
  color: "#60a5fa",
  fontWeight: "700"
};

const highlightsGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "16px",
  position: "relative",
  zIndex: 1
};

const highlightCard = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  padding: "16px 20px",
  background: "rgba(15, 23, 42, 0.5)",
  border: "1px solid rgba(51, 65, 85, 0.4)",
  borderRadius: "14px",
  transition: "all 0.3s ease",
  cursor: "default"
};

const highlightIcon = {
  fontSize: "24px",
  flexShrink: 0
};

const highlightText = {
  fontSize: "14px",
  color: "#94a3b8",
  fontWeight: "500"
};

const statsGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "24px",
  maxWidth: "1000px",
  margin: "0 auto 60px",
  position: "relative",
  zIndex: 1
};

const statCard = {
  position: "relative",
  background: "rgba(15, 23, 42, 0.6)",
  backdropFilter: "blur(10px)",
  border: "1px solid rgba(51, 65, 85, 0.5)",
  borderRadius: "20px",
  padding: "32px 24px",
  textAlign: "center",
  transition: "all 0.4s ease",
  cursor: "default",
  overflow: "hidden"
};

const statCardGradient = {
  position: "absolute",
  inset: 0,
  pointerEvents: "none",
  opacity: 0.5
};

const statIcon = {
  fontSize: "48px",
  marginBottom: "16px",
  display: "inline-block"
};

const statNumber = {
  marginBottom: "12px"
};

const statNumberText = {
  fontSize: "48px",
  fontWeight: "800",
  display: "block"
};

const statLabel = {
  fontSize: "14px",
  color: "#94a3b8",
  fontWeight: "500",
  textTransform: "uppercase",
  letterSpacing: "0.5px"
};

const statProgress = {
  position: "absolute",
  bottom: 0,
  left: 0,
  right: 0,
  height: "3px",
  transformOrigin: "left"
};

const ctaSection = {
  textAlign: "center",
  position: "relative",
  zIndex: 1
};

const ctaText = {
  fontSize: "20px",
  color: "#cbd5e1",
  marginBottom: "24px",
  fontWeight: "500"
};

const ctaButton = {
  display: "inline-flex",
  alignItems: "center",
  gap: "12px",
  padding: "16px 40px",
  background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
  border: "none",
  borderRadius: "14px",
  color: "#ffffff",
  fontSize: "18px",
  fontWeight: "700",
  textDecoration: "none",
  boxShadow: "0 10px 30px rgba(59, 130, 246, 0.3)",
  transition: "all 0.3s ease"
};