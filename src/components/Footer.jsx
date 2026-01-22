import { motion } from "framer-motion";
import { useState } from "react";

export default function Footer() {
  const [hoveredSocial, setHoveredSocial] = useState(null);

  const socialLinks = [
    {
      name: "GitHub",
      icon: "💻",
      url: "#",
      color: "#ffffff"
    },
    {
      name: "LinkedIn",
      icon: "💼",
      url: "#",
      color: "#0077b5"
    },
    {
      name: "Twitter",
      icon: "🐦",
      url: "#",
      color: "#1da1f2"
    },
    {
      name: "Email",
      icon: "📧",
      url: "mailto:aman.frontend.dev@gmail.com",
      color: "#ea4335"
    }
  ];

  const quickLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <footer style={footerStyle}>
      <div style={container}>
        {/* Main Footer Content */}
        <div style={footerGrid}>
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            style={brandSection}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              style={logoWrapper}
            >
              <span style={logo}>A</span>
            </motion.div>
            <h3 style={brandName}>Aman</h3>
            <p style={brandTagline}>
              Crafting exceptional digital experiences with modern web technologies
            </p>
            
            {/* Social Links */}
            <div style={socialGrid}>
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -4, scale: 1.1 }}
                  onHoverStart={() => setHoveredSocial(index)}
                  onHoverEnd={() => setHoveredSocial(null)}
                  style={{
                    ...socialLink,
                    boxShadow: hoveredSocial === index 
                      ? `0 8px 24px ${social.color}40`
                      : "0 2px 8px rgba(0, 0, 0, 0.2)"
                  }}
                  aria-label={social.name}
                >
                  <span style={socialIcon}>{social.icon}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            style={linksSection}
          >
            <h4 style={sectionTitle}>Quick Links</h4>
            <nav style={navLinks}>
              {quickLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 4 }}
                  style={navLink}
                >
                  <span style={linkArrow}>→</span>
                  {link.name}
                </motion.a>
              ))}
            </nav>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            style={contactSection}
          >
            <h4 style={sectionTitle}>Get In Touch</h4>
            <div style={contactInfo}>
              <motion.a
                href="mailto:aman.frontend.dev@gmail.com"
                whileHover={{ scale: 1.02 }}
                style={contactItem}
              >
                <span style={contactIcon}>📧</span>
                <span style={contactText}>aman.frontend.dev@gmail.com</span>
              </motion.a>
              
              <div style={contactItem}>
                <span style={contactIcon}>📍</span>
                <span style={contactText}>Available Worldwide</span>
              </div>

              <motion.div
                style={availabilityBadge}
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <motion.div
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [1, 0.6, 1]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  style={statusDot}
                />
                <span>Available for hire</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          viewport={{ once: true }}
          style={divider}
        />

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          style={bottomBar}
        >
          <p style={copyright}>
            © {new Date().getFullYear()} Aman. All rights reserved.
          </p>
          
          <div style={techStack}>
            <span style={stackText}>Built with</span>
            <motion.span
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.3 }}
              style={techIcon}
            >
              ⚛️
            </motion.span>
            <span style={stackText}>React & Framer Motion</span>
          </div>
        </motion.div>

        {/* Decorative Elements */}
        <div style={decorativeGlow1} />
        <div style={decorativeGlow2} />
      </div>
    </footer>
  );
}

// Styles
const footerStyle = {
  background: "linear-gradient(180deg, #0f172a 0%, #020617 100%)",
  position: "relative",
  overflow: "hidden",
  borderTop: "1px solid #1e293b"
};

const container = {
  maxWidth: "1200px",
  margin: "0 auto",
  padding: "80px 20px 30px",
  position: "relative",
  zIndex: 1
};

const footerGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "50px",
  marginBottom: "50px"
};

const brandSection = {
  display: "flex",
  flexDirection: "column",
  gap: "16px"
};

const logoWrapper = {
  width: "60px",
  height: "60px",
  background: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
  borderRadius: "16px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxShadow: "0 8px 24px rgba(59, 130, 246, 0.3)",
  cursor: "pointer"
};

const logo = {
  fontSize: "2rem",
  fontWeight: "900",
  color: "#ffffff"
};

const brandName = {
  fontSize: "1.75rem",
  fontWeight: "800",
  background: "linear-gradient(135deg, #ffffff 0%, #94a3b8 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
  margin: 0
};

const brandTagline = {
  fontSize: "0.95rem",
  color: "#64748b",
  lineHeight: "1.6",
  maxWidth: "300px"
};

const socialGrid = {
  display: "flex",
  gap: "12px",
  marginTop: "8px"
};

const socialLink = {
  width: "48px",
  height: "48px",
  background: "#1e293b",
  border: "1px solid #334155",
  borderRadius: "12px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  transition: "all 0.3s ease",
  textDecoration: "none"
};

const socialIcon = {
  fontSize: "1.5rem"
};

const linksSection = {
  display: "flex",
  flexDirection: "column",
  gap: "20px"
};

const sectionTitle = {
  fontSize: "1.2rem",
  fontWeight: "700",
  color: "#f1f5f9",
  marginBottom: "8px"
};

const navLinks = {
  display: "flex",
  flexDirection: "column",
  gap: "12px"
};

const navLink = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  fontSize: "0.95rem",
  color: "#94a3b8",
  textDecoration: "none",
  transition: "all 0.3s ease",
  cursor: "pointer"
};

const linkArrow = {
  fontSize: "0.9rem",
  color: "#3b82f6",
  transition: "all 0.3s ease"
};

const contactSection = {
  display: "flex",
  flexDirection: "column",
  gap: "20px"
};

const contactInfo = {
  display: "flex",
  flexDirection: "column",
  gap: "16px"
};

const contactItem = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  color: "#94a3b8",
  fontSize: "0.95rem",
  textDecoration: "none",
  transition: "all 0.3s ease"
};

const contactIcon = {
  fontSize: "1.3rem"
};

const contactText = {
  color: "#94a3b8"
};

const availabilityBadge = {
  display: "inline-flex",
  alignItems: "center",
  gap: "8px",
  padding: "10px 16px",
  background: "rgba(34, 197, 94, 0.1)",
  border: "1px solid rgba(34, 197, 94, 0.3)",
  borderRadius: "50px",
  color: "#4ade80",
  fontSize: "0.85rem",
  fontWeight: "600",
  alignSelf: "flex-start"
};

const statusDot = {
  width: "8px",
  height: "8px",
  background: "#22c55e",
  borderRadius: "50%",
  boxShadow: "0 0 12px rgba(34, 197, 94, 0.8)"
};

const divider = {
  height: "1px",
  background: "linear-gradient(90deg, transparent, #334155, transparent)",
  marginBottom: "30px",
  transformOrigin: "center"
};

const bottomBar = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "20px",
  paddingTop: "20px"
};

const copyright = {
  fontSize: "0.9rem",
  color: "#64748b",
  margin: 0
};

const techStack = {
  display: "flex",
  alignItems: "center",
  gap: "8px"
};

const stackText = {
  fontSize: "0.9rem",
  color: "#64748b"
};

const techIcon = {
  fontSize: "1.2rem",
  display: "inline-block"
};

const decorativeGlow1 = {
  position: "absolute",
  top: "-20%",
  left: "-10%",
  width: "400px",
  height: "400px",
  background: "radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 70%)",
  borderRadius: "50%",
  filter: "blur(60px)",
  pointerEvents: "none"
};

const decorativeGlow2 = {
  position: "absolute",
  bottom: "-20%",
  right: "-10%",
  width: "350px",
  height: "350px",
  background: "radial-gradient(circle, rgba(139, 92, 246, 0.06) 0%, transparent 70%)",
  borderRadius: "50%",
  filter: "blur(60px)",
  pointerEvents: "none"
};