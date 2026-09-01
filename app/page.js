"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Download,
  Code2,
  Sparkles,
} from "lucide-react";

export default function Home() {
  return (
    <main className="portfolio">

      {/* ================= NAVBAR ================= */}

      <nav className="navbar">

        <div className="logo">
          SUNAINA<span>.</span>
        </div>

        <div className="nav-links">

          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>

        </div>

        <a
          href="#contact"
          className="nav-button"
        >
          Let's Talk
          <ArrowUpRight size={16} />
        </a>

      </nav>


      {/* ================= HERO ================= */}

      <section className="hero">

        <motion.div
          className="hero-content"

          initial={{
            opacity: 0,
            y: 40,
          }}

          animate={{
            opacity: 1,
            y: 0,
          }}

          transition={{
            duration: 0.8,
          }}
        >

          <div className="availability">

            <span></span>

            Available for opportunities

          </div>


          <p className="hero-small">
            HELLO, I'M
          </p>


          <h1>

            Sunaina
            <br />

            <span>
              Mogasala.
            </span>

          </h1>


          <h2>
            Full Stack Developer
          </h2>


          <p className="hero-description">

            I build modern, responsive web applications
            that combine clean design with powerful technology.

          </p>


          {/* HERO BUTTONS */}

          <div className="hero-buttons">

            <a
              href="#projects"
              className="primary-button"
            >

              View Projects

              <ArrowDown size={18} />

            </a>


            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="secondary-button"
            >

              <Download size={18} />

              Resume

            </a>

          </div>


          {/* SOCIAL LINKS */}

          <div className="socials">

            <a
              href="https://github.com/Sun06naina"
              target="_blank"
              rel="noreferrer"
            >

              <span>
                GH
              </span>

              GitHub

            </a>


            <a
              href="https://www.linkedin.com/in/sunaina-mogasala-70582b293"
              target="_blank"
              rel="noreferrer"
            >

              <span>
                in
              </span>

              LinkedIn

            </a>


            <a
              href="mailto:mogasalasunaina@gmail.com"
            >

              <Mail size={21} />

              Email

            </a>

          </div>

        </motion.div>


        {/* ================= CODE CARD ================= */}

        <motion.div
          className="hero-card"

          initial={{
            opacity: 0,
            scale: 0.9,
          }}

          animate={{
            opacity: 1,
            scale: 1,
          }}

          transition={{
            duration: 0.8,
            delay: 0.2,
          }}
        >

          <div className="code-window">


            {/* WINDOW HEADER */}

            <div className="window-top">

              <div className="dots">

                <span></span>
                <span></span>
                <span></span>

              </div>

              <span>
                developer.js
              </span>

              <span></span>

            </div>


            {/* CODE */}

            <div className="code-content">

              <p>

                <span className="purple">
                  const
                </span>{" "}

                <span className="blue">
                  developer
                </span>{" "}

                = {"{"}

              </p>


              <p className="indent">

                name:{" "}

                <span className="green">
                  "Sunaina"
                </span>,

              </p>


              <p className="indent">

                role:{" "}

                <span className="green">
                  "Full Stack Developer and AI Enthusiast"
                </span>,

              </p>


              <p className="indent">

                education:{" "}

                <span className="green">
                  "GITAM University"
                </span>,

              </p>


              <p className="indent">

                degree:{" "}

                <span className="green">
                  "B.Tech CSE"
                </span>,

              </p>


              <p className="indent">

                cgpa:{" "}

                <span className="orange">
                  8.31
                </span>,

              </p>


              <p className="indent">

                passion:{" "}

                <span className="green">
                  "Building 🚀"
                </span>

              </p>


              <p>
                {"};"}
              </p>


              <br />


              <p>

                <span className="purple">
                  developer
                </span>

                .

                <span className="blue">
                  build
                </span>

                ();

              </p>


              <p className="comment">

                // turning ideas into reality

              </p>

            </div>

          </div>

        </motion.div>

      </section>


      {/* ================= ABOUT ================= */}

      <section
        id="about"
        className="section"
      >

        <div className="section-label">

          <Sparkles size={18} />

          ABOUT ME

        </div>


        <h2 className="section-title">

          Building things that

          <br />

          <span>
            make an impact.
          </span>

        </h2>


        <div className="about-grid">


          <div className="about-text">

            <p>

              I'm a Computer Science Engineering student
              at <strong>GITAM University</strong>, passionate
              about full-stack development and creating
              meaningful digital experiences.

            </p>


            <p>

              I enjoy turning ideas into functional products
              using modern technologies like React, Next.js,
              Node.js and MongoDB.

            </p>

          </div>


          <div className="education-card">

            <Code2 size={28} />


            <h3>
              GITAM University
            </h3>


            <p>
              B.Tech Computer Science Engineering
            </p>


            <div className="education-bottom">

              <span>
                2023 — 2027
              </span>


              <strong>
                CGPA 8.31
              </strong>

            </div>

          </div>

        </div>

      </section>


      {/* ================= SKILLS ================= */}

      <section
        id="skills"
        className="section skills-section"
      >

        <div className="section-label">

          <Code2 size={18} />

          TECHNOLOGIES

        </div>


        <h2 className="section-title">

          My{" "}

          <span>
            technical toolkit.
          </span>

        </h2>


        <div className="skills-grid">

          {[
            "C",
            "C#",
            "Java",
            "JavaScript",
            "Python",
            "React.js",
            "Next.js",
            "Node.js",
            "Express.js",
            "MongoDB",
            "MySQL",
            "SQL",
            "HTML",
            "CSS",
            "Git",
            "GitHub",
            "Ollama",
          ].map((skill, index) => (

            <motion.div
              className="skill-card"
              key={skill}

              initial={{
                opacity: 0,
                y: 20,
              }}

              whileInView={{
                opacity: 1,
                y: 0,
              }}

              transition={{
                delay: index * 0.04,
              }}

              viewport={{
                once: true,
              }}
            >

              {skill}

            </motion.div>

          ))}

        </div>

      </section>


      {/* ================= EXPERIENCE ================= */}

      <section
        id="experience"
        className="section"
      >

        <div className="section-label">
          EXPERIENCE
        </div>


        <h2 className="section-title">

          Where I've{" "}

          <span>
            worked.
          </span>

        </h2>


        <div className="timeline">


          {/* META DEVELOPERS CLUB */}

          <div className="timeline-item">

            <div className="timeline-dot"></div>


            <div>

              <span className="timeline-date">
                6 Months
              </span>


              <h3>
                Meta Developers Club
              </h3>


              <h4>
                Content Writer
              </h4>


              <p>

                Created technical and non-technical content
                for events and social platforms. Published
                an article on Gen Z marketing trends and
                meme marketing strategies.

              </p>

            </div>

          </div>


          {/* COGNIFYZ */}

          <div className="timeline-item">

            <div className="timeline-dot"></div>


            <div>

              <span className="timeline-date">
                Dec 2025 — Jan 2026
              </span>


              <h3>
                Cognifyz Technologies
              </h3>


              <h4>
                Web Development Intern
              </h4>


              <p>

                Worked on web development tasks including
                frontend design and feature implementation
                while collaborating with the development team.

              </p>

            </div>

          </div>


          {/* BYTEWISE */}

          <div className="timeline-item">

            <div className="timeline-dot"></div>


            <div>

              <span className="timeline-date">
                May 2026 — July 2026
              </span>


              <h3>
                Bytewise Consulting LLP
              </h3>


              <h4>
                Software Development Intern
              </h4>


              <p>

                Developing and implementing frontend and
                backend features using modern web technologies.

              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ================= PROJECTS ================= */}

      <section
        id="projects"
        className="section projects-section"
      >

        <div className="section-label">

          <Sparkles size={18} />

          FEATURED PROJECTS

        </div>


        <h2 className="section-title">

          Things I've{" "}

          <span>
            built.
          </span>

        </h2>


        <div className="projects-grid">


          {/* GROCIFY */}

          <Project
            number="01"
            title="GROCIFY"
            description="A modern full-stack grocery delivery platform with product browsing, search, cart management, authentication and order placement."
            tech="Next.js • React • Node.js • MongoDB"
            live="https://grocify-aibuild.vercel.app/"
            github="https://github.com/Sun06naina/Grocify-Aibuild"
          />


          {/* SMART HOME */}

          <Project
            number="02"
            title="Smart Home"
            description="A fully responsive smart home web application with reusable React components and an interactive user interface."
            tech="HTML • CSS • JavaScript • React"
            live="https://smart-home-website-rosy.vercel.app/"
            github="https://github.com/Sun06naina/smart-home-website"
          />


          {/* PHOTO BOOTH */}

          <Project
            number="03"
            title="Photo Booth"
            description="A web-based photo booth application that accesses the device camera to capture photos and provides an interactive photo preview experience."
            tech="HTML • CSS • JavaScript • Web Camera API"
            live="https://photobooth-eight-henna.vercel.app/"
            github="https://github.com/Sun06naina/photobooth"
          />


          {/* BLOOD BRIDGE */}

          <Project
            number="04"
            title="Blood Bridge AI"
            description="A multi-agent blood donation platform that helps users find suitable donors and hospitals based on blood group, location and emergency status."
            tech="Python • Flask • Pandas • Ollama"
            live = "https://blood-bridge-ai-psi.vercel.app/"
            github="https://github.com/Sun06naina/Blood_Bridge_AI"
          />

        </div>

      </section>


      {/* ================= CERTIFICATIONS ================= */}

      <section
        className="section"
      >

        <div className="section-label">

          <Sparkles size={18} />

          CERTIFICATIONS

        </div>


        <h2 className="section-title">

          Learning &{" "}

          <span>
            growing.
          </span>

        </h2>


        <div className="skills-grid">

          {[
            "Certified C Programming — DATA PRO",
            "Cisco Packet Tracer Certification",
            "Python Programming — Udemy",
            "HTML & CSS — Infosys Springboard",
            "Angular — Infosys Springboard",
            "Data Visualisation — Forage",
            "Software Engineering — JP Morgan Chase & Co",
          ].map((certificate, index) => (

            <motion.div
              className="skill-card"
              key={certificate}

              initial={{
                opacity: 0,
                y: 20,
              }}

              whileInView={{
                opacity: 1,
                y: 0,
              }}

              transition={{
                delay: index * 0.05,
              }}

              viewport={{
                once: true,
              }}
            >

              {certificate}

            </motion.div>

          ))}

        </div>

      </section>


      {/* ================= CONTACT ================= */}

      <section
        id="contact"
        className="contact-section"
      >

        <div className="section-label">
          GET IN TOUCH
        </div>


        <h2>

          Let's build something

          <br />

          <span>
            great together.
          </span>

        </h2>


        <p>

          I'm always open to discussing new opportunities,
          interesting projects and ideas.

        </p>


        <a
           href="https://mail.google.com/mail/?view=cm&fs=1&to=mogasalasunaina@gmail.com"
           target="_blank"
           rel="noopener noreferrer"
           className="primary-button"
        >
          Say Hello
          <ArrowUpRight size={18} />
        </a>

      </section>


      {/* ================= FOOTER ================= */}

      <footer>


        <div className="logo">

          SUNAINA<span>.</span>

        </div>


        <p>

          Designed & Built by Sunaina © 2026

        </p>


        <div className="footer-socials">


          <a
            href="https://github.com/Sun06naina"
            target="_blank"
            rel="noreferrer"
          >
            GH
          </a>


          <a
            href="https://www.linkedin.com/in/sunaina-mogasala-70582b293"
            target="_blank"
            rel="noreferrer"
          >
            in
          </a>


          <a
            href="mailto:mogasalasunaina@gmail.com"
          >

            <Mail size={19} />

          </a>


        </div>

      </footer>

    </main>
  );
}


/* =====================================================
   PROJECT COMPONENT
===================================================== */

function Project({
  number,
  title,
  description,
  tech,
  live,
  github,
}) {

  return (

    <motion.div
      className="project-card"

      whileHover={{
        y: -8,
      }}

      transition={{
        duration: 0.25,
      }}
    >


      <div className="project-number">

        {number}

      </div>


      <div className="project-content">

        <h3>
          {title}
        </h3>


        <p>
          {description}
        </p>


        <span>
          {tech}
        </span>

      </div>


      {/* PROJECT LINKS */}

      <div className="project-links">


        {live && (

          <a
            href={live}
            target="_blank"
            rel="noreferrer"
          >

            Live Demo

            <ArrowUpRight size={16} />

          </a>

        )}


        <a
          href={github}
          target="_blank"
          rel="noreferrer"
        >

          GitHub

          <ArrowUpRight size={16} />

        </a>


      </div>

    </motion.div>

  );
}