import { motion } from "framer-motion";
import { fadeUp } from "../animations";
import { useState } from "react";

export default function Projects() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const projects = [
    {
      title: "FAANG-Style Portfolio",
      desc: "High-performance React portfolio using Framer Motion and modern UI patterns.",
      tags: ["React", "Framer Motion", "CSS3"],
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      icon: "💼"
    },
    {
      title: "Business Landing Page",
      desc: "Conversion-focused landing page with clean layout and responsive design.",
      tags: ["HTML5", "CSS3", "JavaScript"],
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      icon: "🚀"
    },
    {
      title: "Content Platform UI",
      desc: "Reusable frontend architecture for blogs and content-heavy platforms.",
      tags: ["React", "REST API", "Responsive"],
      gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      icon: "📱"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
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
    <section id="projects" style={sectionStyle}>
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
          <h2 style={heading}>Featured Projects</h2>
          <p style={subheading}>Building exceptional digital experiences</p>
        </div>

        <motion.div
          style={grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              whileHover={{ y: -12 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              style={card}
            >
              {/* Gradient Header */}
              <div style={{
                ...cardGradientHeader,
                background: project.gradient
              }}>
                <motion.div
                  animate={{
                    scale: hoveredIndex === index ? 1.2 : 1,
                    rotate: hoveredIndex === index ? 10 : 0
                  }}
                  transition={{ duration: 0.3 }}
                  style={iconContainer}
                >
                  <span style={iconStyle}>{project.icon}</span>
                </motion.div>
              </div>

              {/* Content */}
              <div style={cardContent}>
                <h3 style={projectTitle}>{project.title}</h3>
                <p style={projectDesc}>{project.desc}</p>

                {/* Tags */}
                <div style={tagsContainer}>
                  {project.tags.map((tag, i) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 + i * 0.1 + 0.3 }}
                      viewport={{ once: true }}
                      style={tag_style}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>

                {/* Action Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    ...viewButton,
                    opacity: hoveredIndex === index ? 1 : 0.7
                  }}
                >
                  <span>View Project</span>
                  <motion.span
                    animate={{
                      x: hoveredIndex === index ? 4 : 0
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    →
                  </motion.span>
                </motion.button>
              </div>

              {/* Shine Effect on Hover */}
              <motion.div
                initial={{ x: "-100%" }}
                animate={{
                  x: hoveredIndex === index ? "100%" : "-100%"
                }}
                transition={{ duration: 0.6 }}
                style={shineEffect}
              />

              {/* Border Glow */}
              <div style={{
                ...borderGlow,
                opacity: hoveredIndex === index ? 1 : 0
              }} />
            </motion.div>
          ))}
        </motion.div>

        {/* Background Decorations */}
        <div style={decorativeGrid} />
        <div style={decorativeBlur1} />
        <div style={decorativeBlur2} />
      </motion.div>
    </section>
  );
}

// Styles
const sectionStyle = {
  padding: "100px 20px",
  background: "#0f172a",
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

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
  gap: "32px",
  marginTop: "40px"
};

const card = {
  background: "#1e293b",
  borderRadius: "20px",
  overflow: "hidden",
  cursor: "pointer",
  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
  position: "relative",
  border: "1px solid #334155",
  boxShadow: "0 10px 40px rgba(0, 0, 0, 0.3)"
};

const cardGradientHeader = {
  height: "180px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
  overflow: "hidden"
};

const iconContainer = {
  width: "80px",
  height: "80px",
  background: "rgba(255, 255, 255, 0.95)",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
  backdropFilter: "blur(10px)",
  border: "3px solid rgba(255, 255, 255, 0.3)"
};

const iconStyle = {
  fontSize: "2.5rem"
};

const cardContent = {
  padding: "28px",
  position: "relative",
  zIndex: 1
};

const projectTitle = {
  fontSize: "1.5rem",
  fontWeight: "700",
  color: "#f1f5f9",
  marginBottom: "12px",
  letterSpacing: "-0.01em"
};

const projectDesc = {
  fontSize: "1rem",
  color: "#94a3b8",
  lineHeight: "1.6",
  marginBottom: "20px"
};

const tagsContainer = {
  display: "flex",
  flexWrap: "wrap",
  gap: "8px",
  marginBottom: "24px"
};

const tag_style = {
  padding: "6px 14px",
  background: "rgba(59, 130, 246, 0.1)",
  border: "1px solid rgba(59, 130, 246, 0.3)",
  borderRadius: "20px",
  fontSize: "0.85rem",
  color: "#60a5fa",
  fontWeight: "500",
  backdropFilter: "blur(10px)"
};

const viewButton = {
  width: "100%",
  padding: "14px 24px",
  background: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
  border: "none",
  borderRadius: "12px",
  color: "#ffffff",
  fontSize: "1rem",
  fontWeight: "600",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
  transition: "all 0.3s ease",
  boxShadow: "0 4px 16px rgba(59, 130, 246, 0.3)"
};

const shineEffect = {
  position: "absolute",
  top: 0,
  left: 0,
  width: "50%",
  height: "100%",
  background: "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent)",
  pointerEvents: "none",
  zIndex: 2
};

const borderGlow = {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  borderRadius: "20px",
  border: "2px solid transparent",
  background: "linear-gradient(135deg, #3b82f6, #8b5cf6) border-box",
  WebkitMask: "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)",
  WebkitMaskComposite: "xor",
  maskComposite: "exclude",
  transition: "opacity 0.3s ease",
  pointerEvents: "none"
};

const decorativeGrid = {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundImage: `
    linear-gradient(rgba(59, 130, 246, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(59, 130, 246, 0.03) 1px, transparent 1px)
  `,
  backgroundSize: "50px 50px",
  pointerEvents: "none",
  opacity: 0.5
};

const decorativeBlur1 = {
  position: "absolute",
  top: "10%",
  right: "5%",
  width: "400px",
  height: "400px",
  background: "radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)",
  borderRadius: "50%",
  filter: "blur(60px)",
  pointerEvents: "none"
};

const decorativeBlur2 = {
  position: "absolute",
  bottom: "10%",
  left: "5%",
  width: "350px",
  height: "350px",
  background: "radial-gradient(circle, rgba(59, 130, 246, 0.12) 0%, transparent 70%)",
  borderRadius: "50%",
  filter: "blur(60px)",
  pointerEvents: "none"
};