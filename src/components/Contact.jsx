import { motion } from "framer-motion";
import { fadeUp } from "../animations";
import { useState } from "react";

export default function Contact() {
  const [hoveredCard, setHoveredCard] = useState(null);

  const contactMethods = [
    {
      icon: "📧",
      title: "Email",
      value: "aman.frontend.dev@gmail.com",
      label: "Send me an email",
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      action: "mailto:aman.frontend.dev@gmail.com"
    },
    {
      icon: "💼",
      title: "LinkedIn",
      value: "Connect with me",
      label: "Professional network",
      gradient: "linear-gradient(135deg, #0077b5 0%, #00a0dc 100%)",
      action: "#"
    },
    {
      icon: "💻",
      title: "GitHub",
      value: "Check my code",
      label: "Open source projects",
      gradient: "linear-gradient(135deg, #24292e 0%, #4a5568 100%)",
      action: "#"
    },
    {
      icon: "🌐",
      title: "Portfolio",
      value: "View my work",
      label: "Live projects & demos",
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      action: "#"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12
      }
    }
  };

  const cardVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="contact" style={sectionStyle}>
      <motion.div
        style={container}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div style={headerWrapper}>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={accentLine}
          />
          <h2 style={heading}>Let's Connect</h2>
          <p style={subheading}>Open to frontend developer opportunities</p>
        </div>

        {/* Main Content Grid */}
        <div style={contentGrid}>
          {/* Left Side - Info Card */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            style={infoCard}
          >
            <div style={infoIconWrapper}>
              <motion.div
                animate={{
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <span style={largeIcon}>👋</span>
              </motion.div>
            </div>
            
            <h3 style={infoTitle}>Ready to Build Something Great?</h3>
            <p style={infoText}>
              I'm actively seeking frontend developer opportunities where I can contribute 
              to innovative projects and collaborate with talented teams.
            </p>
            
            <div style={statsGrid}>
              <div style={statItem}>
                <div style={statNumber}>2+</div>
                <div style={statLabel}>Years Experience</div>
              </div>
              <div style={statItem}>
                <div style={statNumber}>15+</div>
                <div style={statLabel}>Projects Done</div>
              </div>
              <div style={statItem}>
                <div style={statNumber}>100%</div>
                <div style={statLabel}>Client Satisfaction</div>
              </div>
            </div>

            <div style={availabilityBadge}>
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [1, 0.7, 1]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                style={pulseDot}
              />
              <span>Available for opportunities</span>
            </div>
          </motion.div>

          {/* Right Side - Contact Methods */}
          <motion.div
            style={contactGrid}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {contactMethods.map((method, index) => (
              <motion.a
                key={method.title}
                href={method.action}
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                onHoverStart={() => setHoveredCard(index)}
                onHoverEnd={() => setHoveredCard(null)}
                style={contactCard}
              >
                <div style={{
                  ...cardGradient,
                  background: method.gradient,
                  opacity: hoveredCard === index ? 1 : 0.9
                }}>
                  <motion.div
                    animate={{
                      scale: hoveredCard === index ? 1.15 : 1,
                      rotate: hoveredCard === index ? 5 : 0
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <span style={cardIcon}>{method.icon}</span>
                  </motion.div>
                </div>

                <div style={cardContent}>
                  <h4 style={cardTitle}>{method.title}</h4>
                  <p style={cardValue}>{method.value}</p>
                  <p style={cardLabel}>{method.label}</p>
                </div>

                {/* Hover Arrow */}
                <motion.div
                  animate={{
                    x: hoveredCard === index ? 4 : 0,
                    opacity: hoveredCard === index ? 1 : 0.5
                  }}
                  style={cardArrow}
                >
                  →
                </motion.div>

                {/* Shine Effect */}
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{
                    x: hoveredCard === index ? "100%" : "-100%"
                  }}
                  transition={{ duration: 0.6 }}
                  style={shineEffect}
                />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Decorative Elements */}
        <div style={decorativeCircle1} />
        <div style={decorativeCircle2} />
        <div style={decorativeCircle3} />
      </motion.div>
    </section>
  );
}

// Styles
const sectionStyle = {
  padding: "100px 20px",
  background: "linear-gradient(180deg, #1e293b 0%, #0f172a 100%)",
  position: "relative",
  overflow: "hidden"
};

const container = {
  maxWidth: "1200px",
  margin: "0 auto",
  position: "relative",
  zIndex: 1
};

const headerWrapper = {
  textAlign: "center",
  marginBottom: "60px"
};

const accentLine = {
  height: "4px",
  background: "linear-gradient(90deg, #3b82f6, #8b5cf6)",
  margin: "0 auto 20px",
  borderRadius: "2px"
};

const heading = {
  fontSize: "clamp(2rem, 5vw, 3rem)",
  fontWeight: "800",
  background: "linear-gradient(135deg, #ffffff 0%, #94a3b8 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
  marginBottom: "12px",
  letterSpacing: "-0.02em"
};

const subheading = {
  fontSize: "1.1rem",
  color: "#94a3b8",
  fontWeight: "400"
};

const contentGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
  gap: "40px",
  marginTop: "40px",
  alignItems: "start"
};

const infoCard = {
  background: "linear-gradient(135deg, #1e293b 0%, #334155 100%)",
  padding: "40px",
  borderRadius: "24px",
  border: "1px solid #334155",
  position: "relative",
  overflow: "hidden",
  boxShadow: "0 10px 40px rgba(0, 0, 0, 0.3)"
};

const infoIconWrapper = {
  marginBottom: "24px"
};

const largeIcon = {
  fontSize: "4rem",
  display: "inline-block"
};

const infoTitle = {
  fontSize: "1.75rem",
  fontWeight: "700",
  color: "#f1f5f9",
  marginBottom: "16px",
  lineHeight: "1.3"
};

const infoText = {
  fontSize: "1rem",
  color: "#94a3b8",
  lineHeight: "1.7",
  marginBottom: "32px"
};

const statsGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "20px",
  marginBottom: "32px"
};

const statItem = {
  textAlign: "center"
};

const statNumber = {
  fontSize: "2rem",
  fontWeight: "800",
  background: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
  marginBottom: "4px"
};

const statLabel = {
  fontSize: "0.75rem",
  color: "#64748b",
  textTransform: "uppercase",
  letterSpacing: "0.05em",
  fontWeight: "500"
};

const availabilityBadge = {
  display: "inline-flex",
  alignItems: "center",
  gap: "8px",
  padding: "12px 20px",
  background: "rgba(34, 197, 94, 0.1)",
  border: "1px solid rgba(34, 197, 94, 0.3)",
  borderRadius: "50px",
  color: "#4ade80",
  fontSize: "0.9rem",
  fontWeight: "600"
};

const pulseDot = {
  width: "8px",
  height: "8px",
  background: "#22c55e",
  borderRadius: "50%",
  boxShadow: "0 0 12px rgba(34, 197, 94, 0.8)"
};

const contactGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
  gap: "20px"
};

const contactCard = {
  background: "#1e293b",
  borderRadius: "16px",
  padding: "24px",
  border: "1px solid #334155",
  cursor: "pointer",
  transition: "all 0.3s ease",
  position: "relative",
  overflow: "hidden",
  textDecoration: "none",
  display: "block",
  boxShadow: "0 4px 24px rgba(0, 0, 0, 0.2)"
};

const cardGradient = {
  width: "60px",
  height: "60px",
  borderRadius: "14px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: "16px",
  transition: "all 0.3s ease",
  boxShadow: "0 4px 16px rgba(0, 0, 0, 0.2)"
};

const cardIcon = {
  fontSize: "2rem",
  display: "inline-block"
};

const cardContent = {
  position: "relative",
  zIndex: 1
};

const cardTitle = {
  fontSize: "1.1rem",
  fontWeight: "700",
  color: "#f1f5f9",
  marginBottom: "6px"
};

const cardValue = {
  fontSize: "0.95rem",
  color: "#60a5fa",
  marginBottom: "4px",
  fontWeight: "500"
};

const cardLabel = {
  fontSize: "0.85rem",
  color: "#64748b"
};

const cardArrow = {
  position: "absolute",
  top: "24px",
  right: "24px",
  fontSize: "1.5rem",
  color: "#60a5fa",
  transition: "all 0.3s ease"
};

const shineEffect = {
  position: "absolute",
  top: 0,
  left: 0,
  width: "50%",
  height: "100%",
  background: "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.08), transparent)",
  pointerEvents: "none",
  zIndex: 2
};

const decorativeCircle1 = {
  position: "absolute",
  top: "10%",
  right: "-10%",
  width: "400px",
  height: "400px",
  background: "radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)",
  borderRadius: "50%",
  filter: "blur(60px)",
  pointerEvents: "none"
};

const decorativeCircle2 = {
  position: "absolute",
  bottom: "-15%",
  left: "-10%",
  width: "450px",
  height: "450px",
  background: "radial-gradient(circle, rgba(139, 92, 246, 0.08) 0%, transparent 70%)",
  borderRadius: "50%",
  filter: "blur(70px)",
  pointerEvents: "none"
};

const decorativeCircle3 = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "300px",
  height: "300px",
  background: "radial-gradient(circle, rgba(59, 130, 246, 0.05) 0%, transparent 70%)",
  borderRadius: "50%",
  filter: "blur(50px)",
  pointerEvents: "none"
};