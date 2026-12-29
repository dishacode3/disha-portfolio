
import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import {
  Float,
  OrbitControls,
  Sphere,
  MeshDistortMaterial,
} from "@react-three/drei";
import "./App.css";
import profilePhoto from "./assets/disha-cartoon.png";

const skills = [
  "Java", "C", "C++", "Python",
  "HTML", "CSS", "JavaScript",
  "React", "MySQL", "Git & GitHub",
  "Data Structures", "Problem Solving"
];

const projects = [
  {
    name: "NexusFlow",
    type: "AI PLATFORM | HACKPHOENIX",
    description:
      "One instruction, multiple apps, one verified outcome. An AI-powered orchestration platform using MCP.",
    tech: "React • Python • FastAPI • MCP"
  },
  {
    name: "RationSeva",
    type: "SOCIAL IMPACT",
    description:
      "A technology-driven project designed to support social impact through digital solutions.",
    tech: "Technology • Web Development"
  }
];

const events = [
  {
    name: "AWS Builder Center",
    detail: "Bengaluru | October 2026",
    description: "Participated in a developer learning and community event."
  },
  {
    name: "AWS User Group Bengaluru",
    detail: "November 2026",
    description: "Explored resilient AI agents, workflows and MCP."
  },
  {
    name: "Confidential Computing Meetup",
    detail: "Bengaluru | December 2026",
    description: "Explored confidential computing, attestation and Kubernetes."
  }
];

function FloatingPlanet() {
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere args={[1.4, 100, 100]} scale={1.5}>
        <MeshDistortMaterial
          color="#b69aff"
          distort={0.35}
          speed={2}
          roughness={0.2}
          metalness={0.4}
        />
      </Sphere>
    </Float>
  );
}

function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="logo">Disha<span>.</span></a>
      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#education">Education</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#events">Events</a>
        <a href="#contact">Contact</a>
      </div>
      <a href="#contact" className="nav-button">Let's Talk ↗</a>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <Navbar />

      <div className="hero-content">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="hello-tag">✦ HELLO, WORLD!</div>
          <p className="intro">I'm Disha R</p>

          <h1>
            Computer Science
            <br />
            <span>Engineering Student.</span>
          </h1>

          <p className="description">
            Passionate about software development, problem solving,
            emerging technologies and building meaningful digital
            experiences.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore My Work ↗
            </a>
            <a href="#contact" className="secondary-button">
              Contact Me
            </a>
          </div>

          <div className="social-links">
            <a href="https://github.com/dishacode3" target="_blank" rel="noreferrer">GH</a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">in</a>
            <a href="mailto:dishanjali3@gmail.com">@</a>
          </div>
        </motion.div>

        <motion.div
          className="profile-container"
          initial={{ opacity: 0, scale: 0.7, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2 }}
        >
          <div className="profile-glow" />
          <motion.img
            src={profilePhoto}
            alt="Disha cartoon portrait"
            className="profile-photo"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <div className="profile-caption">✦ Dream big, build bigger</div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="scroll-down"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        SCROLL TO EXPLORE ↓
      </motion.a>
    </section>
  );
}

function About() {
  return (
    <section className="section about" id="about">
      <p className="section-label">01 — ABOUT ME</p>
      <h2>Curious mind. <span>Creative builder.</span></h2>
      <p>
        I'm a Computer Science Engineering student at Presidency
        University, Bengaluru. I enjoy learning new technologies,
        solving coding problems, participating in tech communities
        and turning ideas into working projects.
      </p>
    </section>
  );
}

function Education() {
  return (
    <section className="section" id="education">
      <p className="section-label">02 — MY ACADEMICS</p>
      <h2>Education & <span>learning.</span></h2>

      <div className="education-card">
        <span>B.TECH • COMPUTER SCIENCE AND ENGINEERING</span>
        <h3>Presidency University</h3>
        <p>Bengaluru, Karnataka</p>
        <p>2024 – 2028</p>
        <p>Current CGPA: 7.52 / 10</p>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section" id="skills">
      <p className="section-label">03 — TECHNICAL SKILLS</p>
      <h2>Tools I <span>work with.</span></h2>

      <div className="skills-grid">
        {skills.map((skill) => (
          <motion.div
            className="skill-card"
            key={skill}
            whileHover={{ y: -6, scale: 1.04 }}
          >
            {skill}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section" id="projects">
      <p className="section-label">04 — SELECTED WORK</p>
      <h2>Projects I've <span>built.</span></h2>

      <div className="project-grid">
        {projects.map((project) => (
          <motion.div
            className="project-card"
            key={project.name}
            whileHover={{ y: -8 }}
          >
            <span>{project.type}</span>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <small>{project.tech}</small>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Events() {
  return (
    <section className="section" id="events">
      <p className="section-label">05 — COMMUNITY & EXPERIENCE</p>
      <h2>Hackathons & <span>tech events.</span></h2>

      <div className="events-list">
        <div className="event-card">
          <span>HACKATHON</span>
          <h3>HACKPHOENIX — NexusFlow</h3>
          <p>Worked on an AI-powered application orchestration idea with a team.</p>
        </div>

        {events.map((event) => (
          <div className="event-card" key={event.name}>
            <span>TECH COMMUNITY</span>
            <h3>{event.name}</h3>
            <p>{event.detail}</p>
            <p>{event.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section className="section" id="achievements">
      <p className="section-label">06 — MILESTONES</p>
      <h2>My learning <span>journey.</span></h2>

      <div className="project-grid">
        <div className="project-card">
          <span>CODING</span>
          <h3>LeetCode</h3>
          <p>Practising Data Structures and Algorithms and building consistency through coding challenges.</p>
          <a href="https://leetcode.com/u/disha_leet/" target="_blank" rel="noreferrer">View LeetCode ↗</a>
        </div>

        <div className="project-card">
          <span>DEVELOPER PROFILE</span>
          <h3>GitHub</h3>
          <p>Sharing coding practice, projects and development work.</p>
          <a href="https://github.com/dishacode3" target="_blank" rel="noreferrer">View GitHub ↗</a>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact" id="contact">
      <p className="section-label">07 — LET'S CONNECT</p>
      <h2>Let's create something <span>amazing.</span></h2>
      <p>Open to learning opportunities, internships and collaborations.</p>
      <a href="mailto:your-email@example.com" className="primary-button">
        Get in Touch ↗
      </a>
    </section>
  );
}

function App() {
  return (
    <>
      <Hero />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Events />
      <Achievements />
      <Contact />
      <footer>Designed & built with 💜 by Disha R © 2026</footer>
    </>
  );
}

export default App;
