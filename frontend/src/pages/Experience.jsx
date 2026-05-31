import "./Experience.css";

const Experience = () => {
  const experiences = [
    {
      year: "2025",
      title: "MERN Stack Development",
      subtitle: "Full Stack Builder",
      description:
        "Built portfolio websites, quiz platforms, and employee management systems using React, Node.js, Express, and MongoDB.",
      tags: ["React", "Node.js", "MongoDB"],
    },
    {
      year: "2025",
      title: "Flutter App Development",
      subtitle: "Mobile App Creator",
      description:
        "Developed mobile apps with login systems, dashboards, profile screens, and healthcare-focused features.",
      tags: ["Flutter", "Dart", "UI"],
    },
    {
      year: "2024 - 2025",
      title: "Hackathons & Workshops",
      subtitle: "Learning & Competition",
      description:
        "Participated in hackathons, organized workshops, and improved problem-solving through practical challenges and teamwork.",
      tags: ["Hackathons", "Workshops", "Teamwork"],
    },
  ];

  return (
    <section className="experience" id="experience">
      <div className="experience-container">
        <div className="experience-header">
          <p className="section-tag">My Journey</p>
          <h1>Experience & Growth Path</h1>
          <p className="experience-desc">
            A timeline of my hands-on development journey, learning milestones,
            and practical work across web, mobile, and creative design.
          </p>
        </div>

        <div className="experience-layout">
          <div className="experience-summary">
            <div className="summary-card">
              <span className="summary-badge">Overview</span>
              <h2>Building skills through real projects</h2>
              <p>
                I focus on learning by doing. Every project, workshop, and
                challenge has helped me improve my development process, design
                sense, and problem-solving ability.
              </p>

              <div className="summary-stats">
                <div className="summary-stat">
                  <h3>15+</h3>
                  <p>Projects</p>
                </div>
                <div className="summary-stat">
                  <h3>3+</h3>
                  <p>Stacks</p>
                </div>
                <div className="summary-stat">
                  <h3>100%</h3>
                  <p>Dedication</p>
                </div>
              </div>
            </div>
          </div>

          <div className="experience-timeline">
            {experiences.map((item, index) => (
              <div className="timeline-item" key={index}>
                <div className="timeline-dot"></div>

                <div className="timeline-card">
                  <div className="timeline-top">
                    <span className="timeline-year">{item.year}</span>
                    <span className="timeline-icon">
                      {index === 0 ? "💻" : index === 1 ? "📱" : "🏆"}
                    </span>
                  </div>

                  <h2>{item.title}</h2>
                  <h3>{item.subtitle}</h3>
                  <p>{item.description}</p>

                  <div className="timeline-tags">
                    {item.tags.map((tag, i) => (
                      <span key={i}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;




