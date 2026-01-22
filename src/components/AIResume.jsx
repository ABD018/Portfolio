import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AIResume() {
  const [resume, setResume] = useState("");
  const [output, setOutput] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);

  const analyze = () => {
    if (!resume.trim()) {
      setOutput("error");
      setTimeout(() => setOutput(""), 2000);
      return;
    }

    setIsAnalyzing(true);
    setOutput("");
    setProgress(0);

    // Simulate progress
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 10;
      });
    }, 150);

    setTimeout(() => {
      clearInterval(progressInterval);
      setProgress(100);
      setIsAnalyzing(false);
      setOutput("success");
    }, 2000);
  };

  const resultData = {
    skills: ["React", "JavaScript", "UI Development", "CSS3", "Git"],
    improvements: [
      "Add performance optimization experience",
      "Highlight accessibility best practices",
      "Include specific project metrics",
      "Add team collaboration details"
    ],
    score: 85
  };

  return (
    <section style={section}>
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={header}
        >
          <div style={iconContainer}>
            <motion.span
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              style={iconGradient}
            >
              🤖
            </motion.span>
          </div>
          <h2 style={title}>AI Resume Analyzer</h2>
          <p style={subtitle}>
            Get instant feedback on your resume with AI-powered insights
          </p>
        </motion.div>

        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={mainCard}
        >
          {/* Textarea Section */}
          <div style={inputSection}>
            <label style={label}>
              <span style={labelText}>Paste Your Resume</span>
              <span style={labelBadge}>{resume.length} characters</span>
            </label>
            
            <motion.textarea
              rows="8"
              placeholder="Paste your resume text here...

Example:
Frontend Developer with 3+ years experience in React, JavaScript, and modern web technologies. Built scalable applications serving 100K+ users..."
              value={resume}
              onChange={e => setResume(e.target.value)}
              whileFocus={{ scale: 1.01 }}
              style={textarea}
            />

            {/* Action Buttons */}
            <div style={buttonGroup}>
              <motion.button
                onClick={analyze}
                disabled={isAnalyzing}
                whileHover={{ scale: isAnalyzing ? 1 : 1.02 }}
                whileTap={{ scale: isAnalyzing ? 1 : 0.98 }}
                style={{
                  ...analyzeButton,
                  opacity: isAnalyzing ? 0.6 : 1,
                  cursor: isAnalyzing ? "not-allowed" : "pointer"
                }}
              >
                {isAnalyzing ? (
                  <>
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      style={spinner}
                    >
                      ⚙️
                    </motion.span>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <span>✨</span>
                    Analyze Resume
                  </>
                )}
              </motion.button>

              {resume && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  onClick={() => {
                    setResume("");
                    setOutput("");
                    setProgress(0);
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  style={clearButton}
                >
                  Clear
                </motion.button>
              )}
            </div>
          </div>

          {/* Progress Bar */}
          <AnimatePresence>
            {isAnalyzing && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                style={progressContainer}
              >
                <div style={progressBar}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    style={progressFill}
                  />
                </div>
                <p style={progressText}>Analyzing resume... {progress}%</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Error Message */}
          <AnimatePresence>
            {output === "error" && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                style={errorBox}
              >
                <span style={errorIcon}>⚠️</span>
                <span>Please paste your resume text first!</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Results Section */}
          <AnimatePresence>
            {output === "success" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                style={resultsContainer}
              >
                {/* Score Card */}
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 }}
                  style={scoreCard}
                >
                  <div style={scoreCircle}>
                    <motion.svg width="120" height="120" style={scoreSvg}>
                      <circle cx="60" cy="60" r="50" style={scoreCircleBg} />
                      <motion.circle
                        cx="60"
                        cy="60"
                        r="50"
                        style={scoreCircleFill}
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: resultData.score / 100 }}
                        transition={{ duration: 1, delay: 0.3 }}
                      />
                    </motion.svg>
                    <div style={scoreNumber}>{resultData.score}</div>
                  </div>
                  <h3 style={scoreTitle}>Resume Score</h3>
                  <p style={scoreDesc}>Good! Your resume is strong</p>
                </motion.div>

                {/* Detected Skills */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  style={resultSection}
                >
                  <h3 style={sectionTitle}>
                    <span style={sectionIcon}>💡</span>
                    Detected Skills
                  </h3>
                  <div style={skillsGrid}>
                    {resultData.skills.map((skill, i) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 + i * 0.1 }}
                        whileHover={{ scale: 1.05, y: -2 }}
                        style={skillTag}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>

                {/* Improvements */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  style={resultSection}
                >
                  <h3 style={sectionTitle}>
                    <span style={sectionIcon}>🎯</span>
                    Suggested Improvements
                  </h3>
                  <ul style={improvementsList}>
                    {resultData.improvements.map((item, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 + i * 0.1 }}
                        style={improvementItem}
                      >
                        <span style={checkmark}>✓</span>
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

// Styles
const section = {
  padding: "100px 0",
  position: "relative",
  overflow: "hidden"
};

const header = {
  textAlign: "center",
  marginBottom: "50px"
};

const iconContainer = {
  marginBottom: "16px"
};

const iconGradient = {
  fontSize: "48px",
  display: "inline-block",
  filter: "drop-shadow(0 0 20px rgba(59, 130, 246, 0.5))"
};

const title = {
  fontSize: "48px",
  fontWeight: "800",
  background: "linear-gradient(135deg, #60a5fa, #a78bfa)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  marginBottom: "12px"
};

const subtitle = {
  fontSize: "18px",
  color: "#94a3b8",
  maxWidth: "600px",
  margin: "0 auto"
};

const mainCard = {
  background: "linear-gradient(135deg, rgba(15, 23, 42, 0.8), rgba(30, 41, 59, 0.6))",
  backdropFilter: "blur(10px)",
  border: "1px solid rgba(51, 65, 85, 0.5)",
  borderRadius: "24px",
  padding: "40px",
  maxWidth: "900px",
  margin: "0 auto",
  boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)"
};

const inputSection = {
  marginBottom: "24px"
};

const label = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "12px"
};

const labelText = {
  fontSize: "16px",
  fontWeight: "600",
  color: "#e5e7eb"
};

const labelBadge = {
  fontSize: "13px",
  color: "#64748b",
  background: "rgba(51, 65, 85, 0.5)",
  padding: "4px 12px",
  borderRadius: "12px"
};

const textarea = {
  width: "100%",
  padding: "20px",
  background: "rgba(15, 23, 42, 0.6)",
  border: "2px solid rgba(51, 65, 85, 0.5)",
  borderRadius: "16px",
  color: "#e5e7eb",
  fontSize: "15px",
  lineHeight: "1.6",
  resize: "vertical",
  fontFamily: "'Inter', system-ui, sans-serif",
  transition: "all 0.3s ease",
  outline: "none"
};

const buttonGroup = {
  display: "flex",
  gap: "12px",
  marginTop: "20px"
};

const analyzeButton = {
  flex: 1,
  padding: "16px 32px",
  background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
  border: "none",
  borderRadius: "12px",
  color: "#ffffff",
  fontSize: "16px",
  fontWeight: "600",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
  boxShadow: "0 8px 24px rgba(59, 130, 246, 0.3)",
  transition: "all 0.3s ease"
};

const clearButton = {
  padding: "16px 32px",
  background: "transparent",
  border: "2px solid rgba(51, 65, 85, 0.5)",
  borderRadius: "12px",
  color: "#94a3b8",
  fontSize: "16px",
  fontWeight: "600",
  transition: "all 0.3s ease",
  cursor: "pointer"
};

const spinner = {
  display: "inline-block"
};

const progressContainer = {
  marginTop: "24px",
  padding: "20px",
  background: "rgba(15, 23, 42, 0.4)",
  borderRadius: "12px",
  border: "1px solid rgba(51, 65, 85, 0.3)"
};

const progressBar = {
  width: "100%",
  height: "8px",
  background: "rgba(51, 65, 85, 0.5)",
  borderRadius: "8px",
  overflow: "hidden",
  marginBottom: "12px"
};

const progressFill = {
  height: "100%",
  background: "linear-gradient(90deg, #3b82f6, #8b5cf6)",
  borderRadius: "8px",
  transition: "width 0.3s ease"
};

const progressText = {
  textAlign: "center",
  color: "#94a3b8",
  fontSize: "14px",
  fontWeight: "500"
};

const errorBox = {
  marginTop: "20px",
  padding: "16px",
  background: "rgba(239, 68, 68, 0.1)",
  border: "1px solid rgba(239, 68, 68, 0.3)",
  borderRadius: "12px",
  color: "#fca5a5",
  display: "flex",
  alignItems: "center",
  gap: "12px",
  fontSize: "14px"
};

const errorIcon = {
  fontSize: "20px"
};

const resultsContainer = {
  marginTop: "32px",
  display: "grid",
  gap: "24px"
};

const scoreCard = {
  textAlign: "center",
  padding: "32px",
  background: "rgba(15, 23, 42, 0.4)",
  borderRadius: "16px",
  border: "1px solid rgba(51, 65, 85, 0.3)"
};

const scoreCircle = {
  position: "relative",
  width: "120px",
  height: "120px",
  margin: "0 auto 20px"
};

const scoreSvg = {
  transform: "rotate(-90deg)"
};

const scoreCircleBg = {
  fill: "none",
  stroke: "rgba(51, 65, 85, 0.5)",
  strokeWidth: "8"
};

const scoreCircleFill = {
  fill: "none",
  stroke: "url(#gradient)",
  strokeWidth: "8",
  strokeLinecap: "round",
  strokeDasharray: "314",
  strokeDashoffset: "0"
};

const scoreNumber = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  fontSize: "36px",
  fontWeight: "800",
  background: "linear-gradient(135deg, #60a5fa, #a78bfa)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent"
};

const scoreTitle = {
  fontSize: "20px",
  fontWeight: "700",
  color: "#e5e7eb",
  marginBottom: "8px"
};

const scoreDesc = {
  fontSize: "14px",
  color: "#94a3b8"
};

const resultSection = {
  padding: "24px",
  background: "rgba(15, 23, 42, 0.4)",
  borderRadius: "16px",
  border: "1px solid rgba(51, 65, 85, 0.3)"
};

const sectionTitle = {
  fontSize: "18px",
  fontWeight: "700",
  color: "#e5e7eb",
  marginBottom: "16px",
  display: "flex",
  alignItems: "center",
  gap: "10px"
};

const sectionIcon = {
  fontSize: "24px"
};

const skillsGrid = {
  display: "flex",
  flexWrap: "wrap",
  gap: "10px"
};

const skillTag = {
  padding: "8px 16px",
  background: "linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(139, 92, 246, 0.2))",
  border: "1px solid rgba(96, 165, 250, 0.3)",
  borderRadius: "20px",
  color: "#60a5fa",
  fontSize: "14px",
  fontWeight: "600",
  cursor: "default",
  transition: "all 0.3s ease"
};

const improvementsList = {
  listStyle: "none",
  padding: 0,
  margin: 0
};

const improvementItem = {
  display: "flex",
  alignItems: "flex-start",
  gap: "12px",
  padding: "12px 0",
  borderBottom: "1px solid rgba(51, 65, 85, 0.3)",
  color: "#cbd5e1",
  fontSize: "15px",
  lineHeight: "1.6"
};

const checkmark = {
  color: "#34d399",
  fontWeight: "800",
  fontSize: "18px",
  flexShrink: 0
};