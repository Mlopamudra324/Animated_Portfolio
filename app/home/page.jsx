import React from 'react'
import Navbar from '../components/Navbar'
import styles from './home.module.css'

import HeroSection from '../components/hero/Page'
import AboutSection from '../components/about/Page'
import SkillsSection from '../components/skills/Page'
import ProjectsSection from '../components/projects/Page'
import ContactSection from '../components/contact/page'

import FloatingParticles from '../components/effects/floatingParticles/Page'
import CustomCursor from '../components/effects/customCursor/Page'

const PortFolioHome = () => {
  return (
    <div className={styles.appRoot}>
      {/* GLOBAL EFFECTS */}
      <FloatingParticles />
      <CustomCursor />

      <Navbar />

      <main className={styles.pageContent}>
        <section id='home'>
          <HeroSection />
        </section>
        <section id='about'>
          <AboutSection />
        </section>
        <section id='skills'>
          <SkillsSection />
        </section>
        <section id='projects'>
          <ProjectsSection />
        </section>
        <section id='contact'>
          <ContactSection />
        </section>

        {/* ===== END LINE ===== */}
        <div className={styles.endLine}></div>
      </main>
    </div>
  )
}

export default PortFolioHome
