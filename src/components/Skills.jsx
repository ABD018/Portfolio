import { motion } from "framer-motion";
import { fadeUp } from "../animations";

export default function Skills() {
  const skills = [
    { name: "HTML5", level: 95, icon: "🌐" },
    { name: "CSS3", level: 92, icon: "🎨" },
    { name: "JavaScript (ES6+)", level: 90, icon: "⚡" },
    { name: "React", level: 88, icon: "⚛️" },
    { name: "Responsive Design", level: 94, icon: "📱" },
    { name: "Performance Optimization", level: 85, icon: "🚀" },
    { name: "REST APIs", level: 87, icon: "🔌" },
    { name: "Git & GitHub", level: 91, icon: "📦" }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="skills" style={sectionStyle}>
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
          <h2 style={heading}>Technical Skills</h2>
          <p style={subheading}>Expertise in modern web technologies</p>
        </div>

        <motion.div
          style={grid}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              style={card}
            >
              <div style={cardHeader}>
                <span style={iconStyle}>{skill.icon}</span>
                <h3 style={skillName}>{skill.name}</h3>
              </div>
              
              <div style={progressBarContainer}>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                  viewport={{ once: true }}
                  style={{
                    ...progressBar,
                    background: `linear-gradient(90deg, #3b82f6 0%, #8b5cf6 100%)`
                  }}
                />
              </div>
              
              <div style={levelWrapper}>
                <span style={levelText}>Proficiency</span>
                <motion.span
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                  viewport={{ once: true }}
                  style={levelPercentage}
                >
                  {skill.level}%
                </motion.span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Decorative Elements */}
        <div style={decorativeCircle1} />
        <div style={decorativeCircle2} />
      </motion.div>
    </section>
  );
}

// Styles
const sectionStyle = {
  padding: "100px 20px",
  background: "linear-gradient(180deg, #0f172a 0%, #1e293b 100%)",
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
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "24px",
  marginTop: "40px"
};

const card = {
  background: "linear-gradient(135deg, #1e293b 0%, #334155 100%)",
  padding: "28px",
  borderRadius: "16px",
  border: "1px solid #334155",
  cursor: "pointer",
  transition: "all 0.3s ease",
  position: "relative",
  overflow: "hidden",
  backdropFilter: "blur(10px)",
  boxShadow: "0 4px 24px rgba(0, 0, 0, 0.2)"
};

const cardHeader = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  marginBottom: "20px"
};

const iconStyle = {
  fontSize: "2rem",
  filter: "drop-shadow(0 2px 8px rgba(59, 130, 246, 0.3))"
};

const skillName = {
  fontSize: "1.1rem",
  fontWeight: "600",
  color: "#f1f5f9",
  margin: 0
};

const progressBarContainer = {
  width: "100%",
  height: "8px",
  background: "#0f172a",
  borderRadius: "4px",
  overflow: "hidden",
  marginBottom: "12px",
  boxShadow: "inset 0 2px 4px rgba(0, 0, 0, 0.3)"
};

const progressBar = {
  height: "100%",
  borderRadius: "4px",
  boxShadow: "0 0 12px rgba(59, 130, 246, 0.5)",
  position: "relative"
};

const levelWrapper = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center"
};

const levelText = {
  fontSize: "0.85rem",
  color: "#64748b",
  textTransform: "uppercase",
  letterSpacing: "0.05em",
  fontWeight: "500"
};

const levelPercentage = {
  fontSize: "1rem",
  fontWeight: "700",
  background: "linear-gradient(90deg, #3b82f6, #8b5cf6)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text"
};

const decorativeCircle1 = {
  position: "absolute",
  top: "-100px",
  right: "-100px",
  width: "300px",
  height: "300px",
  background: "radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)",
  borderRadius: "50%",
  pointerEvents: "none"
};

const decorativeCircle2 = {
  position: "absolute",
  bottom: "-150px",
  left: "-150px",
  width: "400px",
  height: "400px",
  background: "radial-gradient(circle, rgba(139, 92, 246, 0.08) 0%, transparent 70%)",
  borderRadius: "50%",
  pointerEvents: "none"
};