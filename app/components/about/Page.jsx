'use client';

import React from "react";
import styles from "./about.module.css";
import Image from "next/image";
import { FaHtml5, FaCss3Alt, FaJs, FaReact } from "react-icons/fa";
import { SiNextdotjs } from "react-icons/si";

const AboutSection = () => {
  return (
    <section className={styles.aboutContainer}>
      <div className={styles.aboutWrapper}>

        {/* Heading */}
        <div className={styles.aboutText}>
          <h3>✨ Get To Know Me ✨</h3>
          <h2>About Me</h2>
        </div>

        {/* ROW 1 — PROFILE + EDUCATION / EXPERIENCE */}
        <div className={styles.aboutContent}>

          {/* LEFT — PROFILE */}
          <div className={styles.profileWrapper}>
            <div className={styles.gradientRing}></div>

            <div className={styles.profileImg}>
              <Image
                src="/myImg.jpeg"
                alt="Profile"
                width={360}
                height={360}
                priority
              />
            </div>

            {/* Orbiting Icons */}
            <div className={styles.orbit}>
              <span className={styles.skill} style={{ "--i": 0 }}><FaHtml5 /></span>
              <span className={styles.skill} style={{ "--i": 1 }}><FaCss3Alt /></span>
              <span className={styles.skill} style={{ "--i": 2 }}><FaJs /></span>
              <span className={styles.skill} style={{ "--i": 3 }}><FaReact /></span>
              <span className={styles.skill} style={{ "--i": 4 }}><SiNextdotjs /></span>
            </div>
          </div>

          {/* RIGHT — EDUCATION & EXPERIENCE */}
          <div className={styles.infoCards}>
            <div className={styles.card}>
              <h4>🎓 Education</h4>
              <strong>Bachelor’s in Computer Engineering</strong>
              <span>Mid-West University · 2019 – 2023</span>
              <p>Surkhet, Nepal</p>
            </div>

            <div className={styles.card}>
              <h4>💼 Experience</h4>
              <strong>Frontend Developer</strong>
              <span>Togglecorp Solutions · Feb 2024 – Sep 2025</span>
              <br />
              <strong>Frontend Intern</strong>
              <span>Togglecorp Solutions · Nov 2023 – Jan 2024</span>
            </div>
          </div>
        </div>

        {/* ROW 2 — ABOUT + FEATURE CARDS */}
        <div className={styles.aboutRow}>
          <div className={styles.aboutPara}>
            <p>
              I’m a Frontend Developer with 6 months of internship experience, focused on building responsive and user-friendly web applications using React.js and Next.js. I enjoy turning designs into clean, functional interfaces with attention to usability and performance.
              <br/>
              <br/>

During my internship and personal projects, I worked with RESTful APIs, handled data using fetch and Axios, and built reusable UI components. I’m comfortable using Tailwind CSS and PostCSS to create consistent and modern designs.
<br/>
<br/>
I’m eager to learn, open to feedback, and continuously improving my frontend skills while staying up to date with modern web technologies ✨
<br/>
<br/>

⚛️ React-focused
🎨 UI-driven mindset
            </p>
          </div>

          <div className={styles.featureCards}>
            <div className={styles.card}>
              <h4>Clean Code</h4>
              <p>Writing maintainable, scalable, and readable code.</p>
            </div>
            <div className={styles.card}>
              <h4>Modern Design</h4>
              <p>Creating clean, intuitive, and visually appealing interfaces.</p>
            </div>
            <div className={styles.card}>
              <h4>Performance</h4>
              <p>Optimizing applications for speed and smooth user experience.</p>
            </div>
          </div>
        </div>

        {/* QUOTE — BOTTOM & CENTER */}
        <div className={styles.quoteWrapper}>
          <strong className={styles.quote}>
            “Building seamless web experiences, one component at a time.”
          </strong>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
