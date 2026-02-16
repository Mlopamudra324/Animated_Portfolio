import React from "react";
import styles from "./skills.module.css";

const SkillsSection = () => {
  return (
    <section className={styles.skillSectionContainer}>
      <div className={styles.skillSectionWrapper}>
        {/* Heading */}
        <div className={styles.aboutText}>
          <h3>✨ What I Do ✨</h3>
          <h1>Technologies Stack</h1>
          <p>
            Constantly improving and expanding my skill set to stay current with
            industry trends ✨
          </p>
        </div>

        {/* ===== SKILLS GRID ===== */}
        <div className={styles.skillsGrid}>
          {/* Frontend */}
          <div className={styles.skillCard}>
            <h2>Frontend Technologies ✨</h2>

            <SkillBar title="React.js" percent="90%" />
            <SkillBar title="Next.js" percent="85%" />
            <SkillBar title="JavaScript" percent="90%" />
            <SkillBar title="HTML & CSS" percent="95%" />
            <SkillBar title="Tailwind CSS" percent="90%" />
          </div>

          {/* Backend */}
          <div className={styles.skillCard}>
            <h2>Backend & APIs 🚀</h2>

            <SkillBar title="REST APIs" percent="85%" />
            <SkillBar title="GraphQL" percent="80%" />
            <SkillBar title="Node.js" percent="75%" />
          </div>

          {/* Tools */}
          <div className={styles.skillCard}>
            <h2>Tools & Workflow 💖</h2>

            <SkillBar title="Git & GitHub" percent="85%" />
            <SkillBar title="Vite" percent="85%" />
            <SkillBar title="Postman" percent="75%" />
            <SkillBar title="Axios" percent="85%" />
          </div>
        </div>
      </div>
    </section>
  );
};

/* Small reusable component */
const SkillBar = ({ title, percent }) => {
  return (
    <div className={styles.skill}>
      <div className={styles.skillInfo}>
        <span>{title}</span>
        <span>{percent}</span>
      </div>
      <div className={styles.progress}>
        <div className={styles.progressFill} style={{ width: percent }} />
      </div>
    </div>
  );
};

export default SkillsSection;
