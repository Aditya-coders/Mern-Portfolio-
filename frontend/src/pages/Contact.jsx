import React, { useState, useEffect } from "react";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('contact-visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.contact-animate');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setIsLoading(true);

  try {
    const response = await fetch(
      "http://localhost:5000/api/contact",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      }
    );

    const data = await response.json();

    if (data.success) {
      setIsSubmitted(true);
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } else {
      alert("Failed to send message");
    }
  } catch (error) {
    console.error(error);
    alert("Something went wrong");
  }

  setIsLoading(false);
};





  const contactInfo = [
    {
      icon: "📧",
      title: "Email",
      value: "kaditya98019@gmail.com",
      link: "mailto:kumaraditya55513@gmail.com",
      gradient: "linear-gradient(135deg, #ff6b6b, #ee5a24)"
    },
    {
      icon: "📞",
      title: "Phone",
      value: "+91 9801920195",
      link: "tel:+9801920195",
      gradient: "linear-gradient(135deg, #4ecdc4, #44bdba)"
    },
    {
      icon: "📍",
      title: "Location",
      value: "Hazaribagh, Jharkhand (India)",
      link: null,
      gradient: "linear-gradient(135deg, #00d9ff, #0077ff)"
    }
  ];

  const socialLinks = [
    { name: "GitHub", url: "https://github.com/Aditya-coders", icon: "🐙", color: "#ffffff", bg: "rgba(255,255,255,0.1)" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/aditya-kumar-b8756b254", icon: "💼", color: "#0077b5", bg: "rgba(0,119,181,0.1)" },
    { name: "Portfolio", url: "https://adityacoders.netlify.app/", icon: "🌐", color: "#00d9ff", bg: "rgba(0,217,255,0.1)" }
  ];

  return (
    <section className="contact" id="contact">
      <div className="contact-bg-decoration">
        <div className="bg-orb orb-3"></div>
      </div>

      <div className="contact-container">
        <div className="contact-header contact-animate">
          <p className="section-tag">
            <span className="tag-dot"></span>
            Get In Touch
            <span className="tag-line"></span>
          </p>
          <h1>
            Let's Build Something 
            <span className="gradient-text"> Amazing Together</span>
          </h1>
          <p className="contact-desc">
            Have a project idea, collaboration, or opportunity? Feel free to
            reach out. I'm always open to discussing innovative ideas and
            meaningful work.
          </p>
        </div>

        <div className="contact-content">
          {/* Contact Info Section - Two-layer card matching second column height and width */}
          <div className="contact-info-wrapper contact-animate">
            <div className="info-outer-card">
              <div className="info-inner-card">
                {contactInfo.map((info, index) => (
                  <div 
                    key={index} 
                    className="info-card"
                    style={{ '--card-gradient': info.gradient }}
                  >
                    <div className="card-glow"></div>
                    <div className="info-icon-wrapper">
                      <div className="icon-bg"></div>
                      <div className="info-icon">{info.icon}</div>
                    </div>
                    <div className="info-content">
                      <h3>{info.title}</h3>
                      {info.link ? (
                        <a href={info.link} className="info-value">{info.value}</a>
                      ) : (
                        <p className="info-value">{info.value}</p>
                      )}
                    </div>
                    <div className="card-arrow">→</div>
                  </div>
                ))}

                {/* Social Links */}
                <div className="social-wrapper">
                  <div className="social-decoration">
                    <span className="social-line"></span>
                    <span className="social-text">CONNECT WITH ME</span>
                    <span className="social-line"></span>
                  </div>
                  <div className="social-links">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.url}
                        target="_blank"
                        rel="noreferrer"
                        className="social-link"
                        style={{ '--social-color': social.color, '--social-bg': social.bg }}
                      >
                        <span className="social-icon">{social.icon}</span>
                        <span className="social-name">{social.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form - Second column */}
          <form className="contact-form contact-animate" onSubmit={handleSubmit}>
            <div className="form-header">
              <h3>Send a Message</h3>
              <p>Fill out the form below and I'll get back to you soon!</p>
            </div>

            {isSubmitted && (
              <div className="success-message">
                <span>✅</span>
                <p>Message sent successfully! I'll get back to you soon.</p>
              </div>
            )}

            <div className="input-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <span className="input-highlight"></span>
            </div>

            <div className="input-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <span className="input-highlight"></span>
            </div>

            <div className="input-group">
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
              <span className="input-highlight"></span>
            </div>

            <div className="input-group">
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
              <span className="input-highlight"></span>
            </div>

            <button type="submit" className="send-btn" disabled={isLoading}>
              {isLoading ? (
                <span className="btn-loader">
                  <span className="loader-dot"></span>
                  <span className="loader-dot"></span>
                  <span className="loader-dot"></span>
                </span>
              ) : (
                <>
                  <span>Send Message</span>
                  <span className="btn-icon">✈️</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      <div className="contact-particles">
        {[...Array(15)].map((_, i) => (
          <div key={i} className="particle" style={{
            '--delay': `${i * 0.4}s`,
            '--duration': `${3 + (i % 4)}s`,
            '--x': `${Math.random() * 100}%`
          }}></div>
        ))}
      </div>
    </section>
  );
};

export default Contact;