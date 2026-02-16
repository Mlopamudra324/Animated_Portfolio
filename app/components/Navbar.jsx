'use client'

import React, { useState } from 'react'
import styles from './navbar.module.css'

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(false)

  return (
    <nav className={`${styles.navbarContainer} ${darkMode ? styles.dark : ''}`}>
      <div className={styles.navbarWrapper}>

        {/* left section */}
        <div className={styles.leftSection}>
          <span className={styles.icon}>✨</span>
          <h3>Lopamudra Mohanty</h3>
        </div>

        {/* right section */}
        <div className={styles.rightSection}>
          <ul className={styles.navList}>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>

          {/* Day / Night Toggle */}
          {/* <button
            className={styles.toggleBtn}
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? '☀️' : '🌙'}
          </button> */}

          {/* Hire Me Button */}
           <a href='#contact' className={styles.hireBtn } >
            Hire Me
          </a>
        </div>
      </div>
    </nav>
  )
}

export default Navbar