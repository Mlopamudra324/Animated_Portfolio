import React from 'react'
import styles from './contact.module.css'
import { FaLinkedin, FaGithub, FaEnvelope, FaPhone } from 'react-icons/fa'

const ContactSection = () => {
  return (
    <div className={styles.ContactContainer}>
      <div className={styles.ContactWrapper}>

        {/* ===== HEADING ===== */}
        <div className={styles.aboutText}>
          <h3>✨ Let's Connect ✨</h3>
          <h1>Get In Touch 💌</h1>
          <p>
            I'm currently available for freelance work and full-time opportunities. Let's connect and discuss how we can work together! ✨
          </p>
        </div>

        {/* ===== CONTACT CONTENT ===== */}
        <div className={styles.contactContent}>
          
          {/* ===== LEFT: CONTACT FORM ===== */}
          <div className={styles.contactForm}>
            <form>
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
              <textarea placeholder="Your Message" rows="6" required></textarea>
              <button type="submit">Send Message</button>
            </form>
          </div>

          {/* ===== RIGHT: IMAGE + CONNECT INFO ===== */}
          <div className={styles.contactInfo}>

            {/* ===== Circular Image with Animated Dotted Border ===== */}
            <div className={styles.imageWrapper}>
              <div className={styles.animatedCircle}>
                <img src="/contact.jpg" alt="Contact" />
              </div>
            </div>

            {/* ===== Tagline under image ===== */}
            <div className={styles.taglineBtn}>
              Ready to process your ideas into reality!
            </div>

            {/* ===== CONNECT INFO BUTTONS ===== */}
            <div className={styles.connectInfo}>
              <h2>Connect with Me</h2>

              <a className={styles.contactBtn} href="mailto:your.email@example.com">
                <FaEnvelope /> lopamudra324@gmail.com
              </a>

              <a className={styles.contactBtn} href="tel:+911234567890">
                <FaPhone /> +91 9439003688
              </a>

              <a className={styles.contactBtn} href="https://www.linkedin.com/in/yourprofile" target="_blank">
                <FaLinkedin /> LinkedIn Profile
              </a>

              <a className={styles.contactBtn} href="https://github.com/yourusername" target="_blank">
                <FaGithub /> GitHub Profile 
              </a>
            </div>

          </div>

        </div>
      </div>
    </div>
  )
}

export default ContactSection
