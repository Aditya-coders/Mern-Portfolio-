import "./Projects.css";

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        <div className="projects-header">
          <p className="section-tag">My Work</p>
          <h1>Featured Projects & Innovation</h1>
          <p className="projects-desc">
            A collection of impactful projects showcasing my skills in MERN
            Stack, Flutter, UI/UX design, and full-stack problem solving.
          </p>
        </div>

        <div className="project-grid">
          <div className="project-card featured">
            <div className="project-top">
              <span className="project-badge">MERN Stack</span>
              <div className="project-icon">🧠</div>
            </div>

            <h2>Quiz Genius</h2>
            <p>
              Smart interactive quiz platform featuring timer-based quizzes,
              admin dashboard, auto evaluation, anti-cheating system, and
              performance tracking.
            </p>

            <div className="project-tech">
              <span>React</span>
              <span>Node</span>
              <span>MongoDB</span>
            </div>

            <div className="project-buttons">
              <a href="https://quizgeniusweb.netlify.app/" className="live-btn">Live Demo</a>
              <a href="https://github.com/Aditya-coders/MERN-STACK-QUIZ-WEBSITE" className="code-btn">Code</a>
            </div>
          </div>

          <div className="project-card">
            <div className="project-top">
              <span className="project-badge">React + 3D</span>
              <div className="project-icon">🌐</div>
            </div>

            <h2>Portfolio Website</h2>
            <p>
              Premium responsive portfolio with modern UI, 3D animations,
              smooth scroll navigation, mobile responsiveness, and personal
              branding.
            </p>

            <div className="project-tech">
              <span>React</span>
              <span>CSS</span>
              <span>Three.js</span>
            </div>

            <div className="project-buttons">
              <a href="https://adityacoders.netlify.app/" className="live-btn">Live Demo</a>
              <a href="https://github.com/Aditya-coders/Mern-Portfolio-" className="code-btn">Code</a>
            </div>
          </div>

          <div className="project-card">
            <div className="project-top">
              <span className="project-badge">Full Stack</span>
              <div className="project-icon">🏢</div>
            </div>

            <h2>Employee Management</h2>
            <p>
              CRUD-based MERN application for employee registration, search,
              updates, admin controls, and streamlined organizational workflow.
            </p>

            <div className="project-tech">
              <span>Express</span>
              <span>MongoDB</span>
              <span>React</span>
            </div>

            <div className="project-buttons">
              <a href="https://employeemanagementsystem.netlify.app/" className="live-btn">Live Demo</a>
              <a href="https://github.com/Aditya-coders/Employee-Management-System-using-Mern-Stack" className="code-btn">Code</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;





