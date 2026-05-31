



import React, { useEffect } from "react";
import "./Education.css";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { MdSchool } from "react-icons/md";

const Education = () => {
  useEffect(() => {
    // Add intersection observer for smooth reveal
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('timeline-visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.vertical-timeline-element');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const educationData = [
    {
      id: 1,
      date: "2022 - 2026",
      title: "B.Tech in CSE",
      subtitle: "SVIET, Banur (Punjab)",
      description: "Completed B.Tech in Computer Science with focus on web development, software engineering, and practical projects.",
      badge: "Graduated | CGPA: 8.2",
      icon: <MdSchool />
    },
    {
      id: 2,
      date: "2020 - 2022",
      title: "Intermediate (Science)",
      subtitle: "S.S +2 High School Harli",
      description: "Built a strong academic foundation in science and mathematics, securing excellent performance.",
      badge: "83.80%",
      icon: <MdSchool />
    },
    {
      id: 3,
      date: "2010 - 2020",
      title: "Schooling",
      subtitle: "Utkramit Madhya Vidyalaya Harli, Barkagaon",
      description: "Built a strong academic base through dedicated learning and consistent performance during my school years.",
      badge: "Strong Foundation",
      icon: <MdSchool />
    }
  ];

  return (
    <section className="education" id="education">
      <div className="education-container">
        <div className="education-header">
          <p className="section-tag">
            <span className="tag-dot"></span>
            My Education Journey
            <span className="tag-line"></span>
          </p>
          <h1>
            Education & 
            <span className="gradient-text"> Learning Path</span>
          </h1>
          <p className="education-desc">
            My academic journey and continuous learning have shaped my technical
            expertise in development, design, and innovation.
          </p>
        </div>

        <VerticalTimeline lineColor="#00d9ff" animate={true}>
          {educationData.map((item) => (
            <VerticalTimelineElement
              key={item.id}
              className="vertical-timeline-element--work"
              contentStyle={{
                background: "rgba(255,255,255,0.06)",
                color: "#fff",
                borderRadius: "24px",
                boxShadow: "0 20px 45px rgba(0,0,0,0.18)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
              contentArrowStyle={{
                borderRight: "7px solid rgba(255,255,255,0.06)",
              }}
              date={item.date}
              iconStyle={{
                background: "linear-gradient(135deg, #00d9ff, #0077ff)",
                color: "#fff",
                boxShadow: "0 0 20px rgba(0,217,255,0.35)",
                transition: "all 0.3s ease",
              }}
              icon={item.icon}
            >
              <div className="timeline-card-content">
                <div className="card-header">
                  <div className="card-icon-wrapper">
                    <div className="icon-glow"></div>
                    <span className="card-number">0{item.id}</span>
                  </div>
                  <div className="card-decoration">
                    <div className="decoration-line"></div>
                    <div className="decoration-dot"></div>
                  </div>
                </div>

                <h3 className="vertical-timeline-element-title">
                  {item.title}
                </h3>

                <h4 className="vertical-timeline-element-subtitle">
                  {item.subtitle}
                </h4>

                <p>{item.description}</p>

                <div className="badge-wrapper">
                  <span className="edu-badge">
                    <span className="badge-dot"></span>
                    {item.badge}
                  </span>
                </div>

                <div className="card-footer-line"></div>
              </div>
            </VerticalTimelineElement>
          ))}
        </VerticalTimeline>
      </div>

      {/* Decorative elements */}
      <div className="edu-bg-decoration">
        {/* <div className="bg-orb orb-lg"></div>
        <div className="bg-orb orb-sm"></div> */}
      </div>
    </section>
  );
};

export default Education;