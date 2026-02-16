'use client'

import React, { useState } from 'react'
import styles from './projects.module.css'
import { FaGithub } from 'react-icons/fa'  // Import GitHub icon

const projects = [
  {
    title: "Disaster Mapping Application",
    desc: "A real-time disaster mapping application that visualizes natural disasters across regions using interactive maps and live data.",
    tech: ["Next Js", "React", "leaflet", "ReChart"],
    image: "/disaster.png",
    link: "#",
    category: "Web App",
  },
  {
    title: "Weather Application",
    desc: "A user-friendly weather application that provides real-time forecasts, temperature updates, and weather conditions for any location. 🌤️",
    tech: ["Next Js", "React"],
    image: "/weather.png",
    link: "#",
    category: "Web App",
  },
  {
    title: "Job Portal Application",
    desc: "A dynamic job portal that connects job seekers with employers through seamless search, application, and recruitment features.",
    tech: ["React", "tailwind CSS", "MongoDB", "Express.JS"],
    image: "/jobPortal.jpeg",
    link: "#",
    category: "Web App",
  },
  {
    title: "AI Interior Design Tool",
    desc: "Upload a room image and get AI-generated interior design suggestions.",
    tech: ["React", "AI API", "MongoDB"],
    image: "/interior.jpg",
    link: "#",
    category: "Web App",
  },
  
  {
    title: "Booking Application",
    desc: "Full-stack booking app with real-time availability and scheduling.",
    tech: ["React", "Node", "MongoDB"],
    image: "/booking.jpg",
    link: "#",
    category: "Dashboard",
  },
  {
    title: "E-Commerce Platform",
    desc: "A modern e-commerce website with product listing, cart, and authentication.",
    tech: ["React", "Next.js", "Tailwind"],
    image: "/ecommerce.jpg",
    link: "#",
    category: "Web App",
  }, 


]

const categories = ["All", "Web App", "Landing Page", "Dashboard"]

const ProjectsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState("All")

  // Filter projects based on selected category
  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter(project => project.category === selectedCategory)

  return (
    <section className={styles.ProjectsContainer}>
      <div className={styles.ProjectsWrapper}>

        {/* ===== HEADING ===== */}
        <div className={styles.aboutText}>
          <h3>✨ My Work ✨</h3>
          <h1>Featured Projects 🚀</h1>
          <p>
            Here are some of my recent projects that showcase my skills and experience
            in frontend development. Each project demonstrates different aspects of
            modern web development. 💖
          </p>
        </div>

        {/* ===== CATEGORY BUTTONS ===== */}
        <div className={styles.categoryButtons}>
          {categories.map((cat, index) => (
            <button
              key={index}
              className={`${styles.categoryBtn} ${selectedCategory === cat ? styles.active : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ===== PROJECT CARDS ===== */}
        <div className={styles.projectsGrid}>
          {filteredProjects.map((project, index) => (
            <div className={styles.projectCard} key={index}>
              <div className={styles.imageWrapper}>
                <img src={project.image} alt={project.title} loading="lazy" />
              </div>
              <h2>{project.title}</h2>
              <p>{project.desc}</p>
              <div className={styles.techStack}>
                {project.tech.map((tech, i) => <span key={i}>{tech}</span>)}
              </div>
              <a
                href={project.link}
                className={styles.projectBtn}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Project →
              </a>
            </div>
          ))}
        </div>
        {/* ===== SHOW MORE BUTTON ===== */}
        <div className={styles.showMoreWrapper}>
          <a
            href="https://github.com/yourusername"  // Replace with your GitHub link
            target="_blank"
            rel="noopener noreferrer"
            className={styles.showMoreBtn}
          >
            <FaGithub style={{ marginRight: '8px' }} /> Show More Projects
          </a>
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection
