'use client'

import styles from "./hero.module.css";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";

import FloatingParticles from "../effects/floatingParticles/Page";
import CustomCursor from "../effects/customCursor/Page";

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      {/* EFFECTS */}
      {/* <FloatingParticles /> */}
      {/* <CustomCursor />  */}

      {/* HERO CONTENT */}
      <div className={styles.heroContent}>
        <div className={styles.greeting}>
          <h3>✨ Hi there!, I'm ✨</h3>

          {/* NAME */}
          <h1 className={styles.name}>Lopamudra Mohanty</h1>

          <h2 className={styles.role}>
            <span>Frontend Developer</span>
            <span className={styles.dot}>•</span>
            <span>UI/UX Enthusiast</span>
          </h2>
          <p>
            I specialize in creating modern, scalable web experiences with React & Next.js,
            combining clean code, thoughtful UX, and polished animations.
          </p>
        </div>

        <div className={styles.btn}>
          <a href="#contact" className={styles.primaryBtn}>Get In Touch</a>
          <a href="#projects" className={styles.secondaryBtn}>View Work</a>
        </div>

        <div className={styles.socialMediaIcon}>
          <a
            href="https://github.com/Mlopamudra324"
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHubIcon />
          </a>
          <a
            href="https://www.linkedin.com/in/lopamudra-mohanty214/"
            target="_blank"
            rel="noopener noreferrer"
          >
            < LinkedInIcon />
          </a>
          <a
          >
            <EmailIcon/>
          </a>
        </div>

        <div className={styles.downArrow}>
          <ArrowDownwardIcon />
        </div>
      </div>
    </section>
  );
}
