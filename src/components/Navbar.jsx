import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Active section detection
      const sections = ["about", "skills", "projects", "contact"];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        ...nav,
        background: scrolled 
          ? "rgba(2, 6, 23, 0.85)" 
          : "rgba(2, 6, 23, 0.4)",
        backdropFilter: scrolled ? "blur(16px)" : "blur(8px)",
        boxShadow: scrolled 
          ? "0 8px 32px rgba(0, 0, 0, 0.4), 0 0 1px rgba(59, 130, 246, 0.2)" 
          : "none",
        borderBottom: scrolled 
          ? "1px solid rgba(51, 65, 85, 0.3)" 
          : "1px solid transparent"
      }}
    >
      <div className="container" style={inner}>
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={logoContainer}
        >
          <a href="#" style={logo}>
            <span style={logoText}>Aman</span>
            <span style={logoDot}>.</span>
            <span style={logoExt}>dev</span>
          </a>
          {/* Logo underline animation */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ delay: 0.5, duration: 0.8 }}
            style={logoUnderline}
          />
        </motion.div>

        {/* Desktop Navigation Links */}
        <div style={links}>
          {navLinks.map((link, index) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                style={linkWrapper}
              >
                <motion.a
                  href={link.href}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    ...linkStyle,
                    color: isActive ? "#60a5fa" : "#cbd5e1"
                  }}
                >
                  {link.name}
                  
                  {/* Active indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      style={activeIndicator}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  
                  {/* Hover indicator */}
                  <motion.div
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                    style={hoverIndicator}
                  />
                </motion.a>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Button */}
        <motion.a
          href="#contact"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          style={ctaButton}
        >
          <span style={ctaText}>Hire Me</span>
          <motion.span
            animate={{ x: [0, 4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={ctaIcon}
          >
            →
          </motion.span>
        </motion.a>
      </div>

      {/* Scroll Progress Bar */}
      <motion.div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: "linear-gradient(90deg, #3b82f6, #8b5cf6, #ec4899)",
          transformOrigin: "0%",
          scaleX: scrolled ? 1 : 0,
          opacity: scrolled ? 1 : 0
        }}
        initial={{ scaleX: 0 }}
      />
    </motion.nav>
  );
}

// Styles
const nav = {
  position: "sticky",
  top: 0,
  zIndex: 100,
  padding: "16px 0",
  transition: "all 0.3s ease"
};

const inner = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "32px"
};

const logoContainer = {
  position: "relative",
  display: "inline-block"
};

const logo = {
  fontSize: "28px",
  fontWeight: "800",
  textDecoration: "none",
  display: "flex",
  alignItems: "center",
  gap: "2px",
  position: "relative",
  zIndex: 1
};

const logoText = {
  background: "linear-gradient(135deg, #60a5fa, #a78bfa)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontWeight: "800"
};

const logoDot = {
  color: "#3b82f6",
  fontSize: "32px",
  fontWeight: "900"
};

const logoExt = {
  color: "#94a3b8",
  fontWeight: "500",
  fontSize: "24px"
};

const logoUnderline = {
  position: "absolute",
  bottom: "-4px",
  left: 0,
  height: "2px",
  background: "linear-gradient(90deg, #3b82f6, #8b5cf6)",
  borderRadius: "2px"
};

const links = {
  display: "flex",
  gap: "40px",
  alignItems: "center",
  flex: 1,
  justifyContent: "center"
};

const linkWrapper = {
  position: "relative"
};

const linkStyle = {
  position: "relative",
  fontSize: "15px",
  fontWeight: "500",
  textDecoration: "none",
  padding: "8px 4px",
  display: "inline-block",
  transition: "color 0.3s ease",
  letterSpacing: "0.3px"
};

const activeIndicator = {
  position: "absolute",
  bottom: "-6px",
  left: 0,
  right: 0,
  height: "2px",
  background: "linear-gradient(90deg, #3b82f6, #8b5cf6)",
  borderRadius: "2px"
};

const hoverIndicator = {
  position: "absolute",
  bottom: "-6px",
  left: "50%",
  transform: "translateX(-50%)",
  height: "2px",
  background: "rgba(96, 165, 250, 0.5)",
  borderRadius: "2px",
  transition: "width 0.3s ease"
};

const ctaButton = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  padding: "10px 24px",
  background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
  borderRadius: "10px",
  textDecoration: "none",
  fontWeight: "600",
  fontSize: "14px",
  color: "#ffffff",
  boxShadow: "0 4px 15px rgba(59, 130, 246, 0.3)",
  transition: "all 0.3s ease",
  border: "1px solid rgba(255, 255, 255, 0.1)"
};

const ctaText = {
  letterSpacing: "0.3px"
};

const ctaIcon = {
  fontSize: "16px",
  display: "flex",
  alignItems: "center"
};

// Add this CSS animation to your index.css or style tag
const style = document.createElement('style');
style.textContent = `
  @keyframes pulse {
    0%, 100% {
      opacity: 1;
      transform: scale(1);
    }
    50% {
      opacity: 0.7;
      transform: scale(1.1);
    }
  }
`;
document.head.appendChild(style);