

import { useEffect, useRef } from "react";
import "./About.css";

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section className="about" id="about" ref={sectionRef}>
      <div className="about-container">
        {/* Decorative elements */}
        <div className="orb-decoration orb-1"></div>
        <div className="orb-decoration orb-2"></div>
        <div className="orb-decoration orb-3"></div>

        <div className="about-header">
          <div className="header-badge">
            <span className="badge-icon">⚡</span>
            <p className="about-tag">Get To Know More</p>
          </div>
          <h1>
            About <span className="gradient-text">Me</span>
          </h1>
          <div className="title-underline">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <p className="about-intro">
            I'm <span className="highlight">Aditya Kumar</span> — a passionate MERN Stack & Flutter Developer who
            loves building responsive, scalable, and visually engaging digital
            experiences. My focus is on modern UI, smooth performance, and
            innovative solutions that create real impact.
          </p>
        </div>

        <div className="about-content">
          <div className="about-left">
            <div className="about-card main-card">
              <div className="card-icon">🌟</div>
              <h3>Who I Am</h3>
              <div className="card-divider"></div>
              <p>
                Passionate Web Developer with strong experience in MERN Stack
                (MongoDB, Express.js, React.js, Node.js) and Flutter
                development. Skilled in creating modern websites, interactive
                applications, and scalable projects with clean architecture.
              </p>

              <div className="quote-box">
                <span className="quote-icon">"</span>
                <p>Code is poetry written in logic — I make it beautiful.</p>
              </div>

              <p>
                I continuously explore new technologies, improve my development
                skills, and aim to contribute to innovative projects in the
                tech world.
              </p>

              <div className="signature">
                <div className="signature-line"></div>
                <span>Aditya Kumar</span>
              </div>
            </div>
          </div>

          <div className="about-right">
            <div className="stats-grid">
              <div className="stat-box">
                <div className="stat-icon">📚</div>
                <div className="stat-content">
                  <h2>2<span>+</span></h2>
                  <p>Years Learning</p>
                </div>
                <div className="stat-hover-effect"></div>
              </div>

              <div className="stat-box">
                <div className="stat-icon">🚀</div>
                <div className="stat-content">
                  <h2>15<span>+</span></h2>
                  <p>Projects Built</p>
                </div>
                <div className="stat-hover-effect"></div>
              </div>

              <div className="stat-box">
                <div className="stat-icon">💻</div>
                <div className="stat-content">
                  <h2>10<span>+</span></h2>
                  <p>Technologies</p>
                </div>
                <div className="stat-hover-effect"></div>
              </div>

              <div className="stat-box">
                <div className="stat-icon">🏆</div>
                <div className="stat-content">
                  <h2>5<span>th</span></h2>
                  <p>Hackathon Rank</p>
                </div>
                <div className="stat-hover-effect"></div>
              </div>
            </div>

            <div className="journey-card">
              <div className="journey-icon">🎯</div>
              <h4>My Journey</h4>
              <p>Started coding in 2022 | 500+ hours of coding </p>
              <div className="progress-bar">
                <div className="progress-fill"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="skills-preview">
          <div className="skills-header">
            <div className="skills-icon">⚙️</div>
            <h3>Core Expertise</h3>
            <p>Technologies I work with</p>
          </div>

          <div className="skill-tags">
            <span className="skill-tag">
              <i className="skill-dot"></i>
              C++
            </span>
            <span className="skill-tag">
              <i className="skill-dot"></i>
              JavaScript
            </span>
            <span className="skill-tag">
              <i className="skill-dot"></i>
              React.js
            </span>
            <span className="skill-tag">
              <i className="skill-dot"></i>
              Node.js
            </span>
            <span className="skill-tag">
              <i className="skill-dot"></i>
              Express.js
            </span>
            <span className="skill-tag">
              <i className="skill-dot"></i>
              MongoDB
            </span>
            <span className="skill-tag">
              <i className="skill-dot"></i>
              Flutter
            </span>
            <span className="skill-tag">
              <i className="skill-dot"></i>
              UI/UX
            </span>
            <span className="skill-tag">
              <i className="skill-dot"></i>
              GitHub
            </span>
            <span className="skill-tag">
              <i className="skill-dot"></i>
              SEO
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
