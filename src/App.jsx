import { useState, useEffect, useRef } from 'react'
import './App.css'

// Custom hook for fade-up animation on scroll
function useFadeUp() {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [])

  return [ref, isVisible]
}

// FadeUp wrapper component
function FadeUp({ children, delay = 0 }) {
  const [ref, isVisible] = useFadeUp()
  return (
    <div
      ref={ref}
      className={`fade-up ${isVisible ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

// Navigation Component
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => {
    setMenuOpen(false)
  }

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#education', label: 'Education' },
    { href: '#contact', label: 'Contact' },
  ]

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#home" className="nav-logo">HM</a>
        <ul className={`nav-menu ${menuOpen ? 'active' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.href} className="nav-item">
              <a
                href={link.href}
                className="nav-link"
                onClick={closeMenu}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div
          className={`hamburger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  )
}

// Hero Section
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-text">
          <FadeUp>
            <p className="hero-greeting">👋 Hi, I'm</p>
            <h1 className="hero-name">Hemanth Munireddy</h1>
            <h2 className="hero-title">Controls & Automation Engineer</h2>
            <p className="hero-description">
              Mechatronics graduate student and Associate Controls Engineer at Tesla (SEMI team)
              with hands-on experience across multiple PLC platforms. Experienced in commissioning
              battery module pilot and high-volume production lines, configuring VFDs and servo drives,
              and integrating FANUC robots and vision systems with PLCs for industrial automation.
            </p>
            <div className="hero-buttons">
              <a href="#contact" className="btn btn-primary">Get In Touch</a>
            </div>
            <div className="hero-social">
              <a href="https://www.linkedin.com/in/hemanthmuni/" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="https://github.com/hemanthmunireddy" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-github"></i>
              </a>
            </div>
          </FadeUp>
        </div>
        <div className="hero-image">
          <FadeUp delay={200}>
            <img src="pfp.png" alt="Hemanth Munireddy" className="profile-image" />
          </FadeUp>
        </div>
      </div>
      <div className="scroll-indicator" onClick={() => {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
      }}>
        <span>Scroll Down</span>
        <i className="fas fa-chevron-down"></i>
      </div>
    </section>
  )
}

// About Section
function About() {
  return (
    <section className="about section" id="about">
      <div className="container">
        <FadeUp>
          <h2 className="section-title">About Me</h2>
        </FadeUp>
        <div className="about-content">
          <div className="about-text">
            <FadeUp>
              <p>
                I'm a passionate Controls & Automation Engineer currently working at <strong>Tesla</strong>
                on the SEMI team, where I contribute to cutting-edge battery module production lines.
                My expertise spans across PLC programming, robot integration, SCADA systems, and
                industrial automation.
              </p>
            </FadeUp>
            <FadeUp delay={100}>
              <p>
                With a Master's degree in Mechatronics from Michigan Technological University and
                hands-on experience with Siemens, Allen Bradley, Mitsubishi, and FANUC systems,
                I bring a comprehensive skill set to solve complex automation challenges.
              </p>
            </FadeUp>
            <FadeUp delay={200}>
              <p>
                I'm particularly interested in Industry 4.0 technologies, machine learning applications
                in manufacturing, and developing innovative solutions that improve efficiency and
                productivity in industrial settings.
              </p>
            </FadeUp>
          </div>
          <div className="about-stats">
            <FadeUp delay={100}>
              <div className="stat-item">
                <span className="stat-number">5+</span>
                <span className="stat-label">PLC Platforms</span>
              </div>
            </FadeUp>
            <FadeUp delay={200}>
              <div className="stat-item">
                <span className="stat-number">10+</span>
                <span className="stat-label">Projects Completed</span>
              </div>
            </FadeUp>
            <FadeUp delay={300}>
              <div className="stat-item">
                <span className="stat-number">4</span>
                <span className="stat-label">Certifications</span>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  )
}

// Skills Section
function Skills() {
  const skills = [
    {
      icon: 'fas fa-microchip',
      title: 'PLC Programming',
      items: ['Siemens TIA Portal', 'Studio 5000 / ControlLogix', 'Mitsubishi GX Works', 'Schneider EcoStruxure', 'Unitronics']
    },
    {
      icon: 'fas fa-desktop',
      title: 'SCADA / HMI',
      items: ['WinCC', 'Ignition', 'FactoryTalk View SE', 'GOT', 'Vijeo Designer']
    },
    {
      icon: 'fas fa-robot',
      title: 'Robot Programming',
      items: ['FANUC Roboguide & TP', 'ABB FlexPendant', 'CimStation']
    },
    {
      icon: 'fas fa-code',
      title: 'Other Skills',
      items: ['SQL Database', 'Python Data Analysis', 'Machine Learning (Regression & Classification)', 'Node-RED']
    }
  ]

  return (
    <section className="skills section" id="skills">
      <div className="container">
        <FadeUp>
          <h2 className="section-title">Skills & Expertise</h2>
        </FadeUp>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <FadeUp key={index} delay={index * 100}>
              <div className="skill-card">
                <div className="skill-icon">
                  <i className={skill.icon}></i>
                </div>
                <h3>{skill.title}</h3>
                <ul>
                  {skill.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}

// Experience Section
function Experience() {
  const experiences = [
    {
      title: 'Associate Controls Engineer',
      company: 'Tesla',
      date: 'Dec 2025 - Present',
      description: [
        'Integrated Ultrasonic and photoelectric sensors, Mantis vision camera for automated cells and programmed alarms to eliminate scrap and NCM battery modules by 40%.',
        'Commissioned and sustained battery module lines through continuous improvements and troubleshooting the automated systems achieving the Peak OEE.'
      ]
    },
    {
      title: 'Manufacturing Controls Engineering Intern',
      company: 'Tesla',
      date: 'Previous Internship',
      description: [
        'Optimized CTA station standby condition by designing a new sequence on PLC-Robot Handshake that eliminated gantry-cell desynchronization delays, reducing cycle time by 15s and tip change by 25%.',
        'Eliminated manual operation for ratio check process by designing PLC-Gantry handshake automation and integrated tip checking using Keyence LR sensors.',
        'Developed pump interlocks for battery module line to avoid adhesive mixing by integrating barcode scanners and WinCC HMI templates.',
        'Eliminated 35% of manual robot recovery tasks by modifying PLC graph code and FANUC robot programs.'
      ]
    },
    {
      title: 'Automation Controls Engineer',
      company: 'Global Vacuum Products',
      date: 'March 2023 - Nov 2023',
      description: [
        'Contributed in developing Graph sequences for Vacuum Impregnation process.',
        'Documented PLC programs and control sequences to support Standard Operating Procedures (SOPs).',
        'Verified PLC code functionality by connecting and testing on designated test benches.',
        'Resolved over 15 technical tickets by providing detailed documentation and relevant datasheets.'
      ]
    }
  ]

  return (
    <section className="experience section" id="experience">
      <div className="container">
        <FadeUp>
          <h2 className="section-title">Work Experience</h2>
        </FadeUp>
        <div className="timeline">
          {experiences.map((exp, index) => (
            <FadeUp key={index} delay={index * 150}>
              <div className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <div className="timeline-header">
                    <h3>{exp.title}</h3>
                    <span className="timeline-company">{exp.company}</span>
                  </div>
                  <p className="timeline-date">{exp.date}</p>
                  <ul className="timeline-description">
                    {exp.description.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}

// Projects Section
function Projects() {
  const projects = [
    {
      icon: 'fas fa-robot',
      title: 'Automated Inspection & Sorting System',
      description: 'Built a miniature industrial control panel integrating Allen Bradley MicroLogix 850 PLC, sensors, FANUC robot. Programmed ladder logic for part segregation and established PLC-Robot communication via Ethernet IP.',
      tags: ['Allen Bradley', 'FANUC', 'Ethernet IP'],
      links: [
        { icon: 'fas fa-video', label: 'Video', href: 'https://drive.google.com/file/d/152H4bomftluSTq7-PDhdxvCThJE3Njtl/view?usp=drive_link' },
        { icon: 'fas fa-film', label: 'Short Video', href: 'https://drive.google.com/file/d/1zFavhhW5IwPKEUOX1pLkGWlN5phOJ1ts/view?usp=drive_link' }
      ]
    },
    {
      icon: 'fas fa-tools',
      title: 'Advanced Fastening System Optimization',
      description: 'Designed and 3D-printed custom end effector to integrate Bosch electric screwdriver with FANUC LR Mate 200iC robot. Achieved 30% increase in performance and 20% reduction in cycle times.',
      tags: ['FANUC', '3D Printing', 'Torque Control'],
      links: [
        { icon: 'fas fa-video', label: 'Video', href: 'https://drive.google.com/file/d/1RvWt3zlZcGb3rKvpXD1IwrS37_vgeLX2/view?usp=drive_link' },
        { icon: 'fas fa-file-alt', label: 'Report', href: 'https://drive.google.com/file/d/1ukJjAIbInrGCaXu_DM7fuGiB8CVQARqM/view?usp=drive_link' }
      ]
    },
    {
      icon: 'fas fa-battery-full',
      title: 'Battery Handling using FANUC Robot',
      description: 'Designed robust pick-and-place operations for handling inclined objects. Developed precise robotic motions ensuring secure handling of irregularly positioned batteries with optimized motion sequences.',
      tags: ['FANUC', 'Pick & Place', 'Vision System'],
      links: [
        { icon: 'fas fa-video', label: 'Video', href: 'https://drive.google.com/file/d/1s7rbbNLWDFGbCjEYHxYW-8YmuNVPgY4s/view?usp=drive_link' }
      ]
    },
    {
      icon: 'fas fa-luggage-cart',
      title: 'PLC Based Baggage Screening with HMI',
      description: 'Designed automated baggage screening system using Allen-Bradley CompactLogix PLC and FactoryTalk View HMI. Integrated sensors and solenoid-actuated diversion for enhanced airport security.',
      tags: ['CompactLogix', 'FactoryTalk', 'Safety Systems'],
      links: [
        { icon: 'fas fa-video', label: 'Video', href: 'https://drive.google.com/file/d/18izs8OEbYTC-3akZPCTLphO0hwt3Y2RZ/view?usp=drive_link' }
      ]
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Safety Proposal for Tension Testing Machine',
      description: 'Enhanced operator safety by integrating safety components (two-hand control, safety relay, door interlock). Achieved PL b with MTTFd up to 76.92 years and Diagnostic Coverage above 95%.',
      tags: ['Safety Systems', 'Risk Assessment', 'ISO Standards'],
      links: [
        { icon: 'fas fa-file-alt', label: 'Report', href: 'https://drive.google.com/file/d/1WdcxIctHw6QWlvZSU62fZo6S1yxoz6fD/view?usp=drive_link' }
      ]
    },
    {
      icon: 'fas fa-chart-line',
      title: 'PID Controller Design for Magnetic Levitation',
      description: 'Designed PID controller using Cohen-Coon method for magnetic levitation system. Achieved rise time of 2.8s, overshoot of 3%, and settling time of 5.1s with zero steady-state error.',
      tags: ['MATLAB', 'Control Systems', 'PID Tuning'],
      links: [
        { icon: 'fas fa-file-alt', label: 'Report', href: 'https://drive.google.com/file/d/10yvCP0mrvMw3rYTmnKT2Ls4WWmdDa6y0/view?usp=drive_link' }
      ]
    },
    {
      icon: 'fas fa-database',
      title: 'SQL Driven Database Management & Analysis',
      description: 'Crafted ER diagrams and utilized SQL for advanced data querying and analysis for restaurant and supply chain datasets. Created complex queries to extract meaningful insights.',
      tags: ['SQL', 'Database Design', 'Data Analysis'],
      links: [
        { icon: 'fas fa-file-alt', label: 'Report', href: 'https://docs.google.com/presentation/d/12dAn-hdMEfNlKBexlSGdcOpKyiXE27LR/edit?usp=drive_link' }
      ]
    },
    {
      icon: 'fas fa-heartbeat',
      title: 'Cardiovascular Disease Prediction using ML',
      description: 'Led exploration of 308,854 records dataset. Applied EDA, feature engineering, and handled class imbalance with SMOTE. Implemented ML classifiers with Naive Bayes achieving best accuracy.',
      tags: ['Python', 'Machine Learning', 'Classification'],
      links: [
        { icon: 'fas fa-file-alt', label: 'Report', href: 'https://drive.google.com/file/d/199sTHk4ELnh7AEVgIO1uo2BRP1IV_nb9/view?usp=drive_link' }
      ]
    },
    {
      icon: 'fas fa-car',
      title: 'Automobile Price Prediction using Regression',
      description: 'Conducted data preprocessing and feature engineering to predict automobile prices. Implemented various regression models using Python to accurately predict prices based on multiple features.',
      tags: ['Python', 'Regression', 'Machine Learning'],
      links: [
        { icon: 'fas fa-file-alt', label: 'Report', href: 'https://drive.google.com/file/d/174B42unMLL7iDoApJK_Y4JO0QNXAzlzX/view?usp=drive_link' }
      ]
    }
  ]

  return (
    <section className="projects section" id="projects">
      <div className="container">
        <FadeUp>
          <h2 className="section-title">Projects</h2>
        </FadeUp>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <FadeUp key={index} delay={(index % 3) * 100}>
              <div className="project-card">
                <div className="project-icon">
                  <i className={project.icon}></i>
                </div>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, i) => (
                    <span key={i}>{tag}</span>
                  ))}
                </div>
                <div className="project-links">
                  {project.links.map((link, i) => (
                    <a key={i} href={link.href} target="_blank" rel="noopener noreferrer">
                      <i className={link.icon}></i> {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}

// Education Section
function Education() {
  const education = [
    {
      icon: 'fas fa-graduation-cap',
      title: 'M.S. Mechatronics, Robotics & Automation',
      institution: 'Michigan Technological University',
      date: 'Expected Dec 2025'
    },
    {
      icon: 'fas fa-university',
      title: 'B.E. Mechanical Engineering',
      institution: 'Visveswaraya Technological University',
      date: 'Jun 2023'
    },
    {
      icon: 'fas fa-laptop-code',
      title: 'Post Graduate Program in Data Science & Engineering',
      institution: 'Nov 2023',
      date: ''
    }
  ]

  const certifications = [
    { title: 'Graduate Certificate in Controls & Automation', institution: 'Michigan Technological University', link: 'https://drive.google.com/file/d/1djJpjA1E963G5eLGPF2JW6T95F1thWPx/view?usp=drivesdk' },
    { title: 'FANUC CERT-1 Handling Tools & Operations', institution: 'FANUC AMERICA Corporation' },
    { title: 'Ignition 8.3, 8.1 Credential', institution: 'Inductive University' },
    { title: 'Industrial Automation Training', institution: 'Difacto Robotics and Automation' }
  ]

  return (
    <section className="education section" id="education">
      <div className="container">
        <FadeUp>
          <h2 className="section-title">Education</h2>
        </FadeUp>
        <div className="education-grid">
          {education.map((edu, index) => (
            <FadeUp key={index} delay={index * 100}>
              <div className="education-card">
                <div className="education-icon">
                  <i className={edu.icon}></i>
                </div>
                <h3>{edu.title}</h3>
                <p className="education-institution">{edu.institution}</p>
                {edu.date && <p className="education-date">{edu.date}</p>}
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp>
          <h2 className="section-title" style={{ marginTop: '60px' }}>Certifications</h2>
        </FadeUp>
        <div className="certifications-grid">
          {certifications.map((cert, index) => (
            <FadeUp key={index} delay={index * 100}>
              <div className="certification-card">
                <i className="fas fa-certificate"></i>
                <h4>{cert.title}</h4>
                <p>{cert.institution}</p>
                {cert.link && <a href={cert.link} target="_blank" rel="noopener noreferrer">View Certificate</a>}
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp>
          <h2 className="section-title" style={{ marginTop: '60px' }}>Publication</h2>
        </FadeUp>
        <FadeUp>
          <div className="publication-card">
            <i className="fas fa-book"></i>
            <div>
              <h4>Industry 4.0 System Integration Application using PLC, Robot Arm, Node-RED SCADA, and Human-Machine Interfaces</h4>
              <p>Published on IEEE Xplore</p>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}

// Contact Section
function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="container">
        <FadeUp>
          <h2 className="section-title">Get In Touch</h2>
        </FadeUp>
        <FadeUp>
          <p className="contact-subtitle">
            I'm always open to discussing new opportunities, collaborations, or just having a chat about automation and technology.
          </p>
        </FadeUp>
        <FadeUp>
          <div className="contact-content">
            <div className="contact-info">
              <a href="https://www.linkedin.com/in/hemanthmuni/" target="_blank" className="contact-item">
                <i className="fab fa-linkedin"></i>
                <span>linkedin.com/in/hemanthmuni/</span>
              </a>
              <a href="tel:+19063199824" className="contact-item">
                <i className="fas fa-phone"></i>
                <span>+1 (906) 319-9824</span>
              </a>
              <a href="https://github.com/hemanthmunireddy" target="_blank" className="contact-item">
                <i className="fab fa-github"></i>
                <span>github.com/hemanthmunireddy</span>
              </a>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}

// Footer Component
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; 2026 Hemanth Munireddy. All rights reserved.</p>
        <div className="footer-social">
          <a href="https://www.linkedin.com/in/hemanthmuni/" target="_blank"><i className="fab fa-linkedin"></i></a>
          <a href="https://github.com/hemanthmunireddy" target="_blank"><i className="fab fa-github"></i></a>
        </div>
      </div>
    </footer>
  )
}

// Main App Component
function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App