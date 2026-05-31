

// import React, { useEffect, useRef } from "react";
// import "./Footer.css";

// const Footer = () => {
//   const footerRef = useRef(null);

//   useEffect(() => {
//     // Add scroll reveal animation
//     const observerOptions = {
//       threshold: 0.1,
//       rootMargin: "0px 0px -50px 0px"
//     };

//     const observer = new IntersectionObserver((entries) => {
//       entries.forEach(entry => {
//         if (entry.isIntersecting) {
//           entry.target.classList.add('footer-visible');
//           observer.unobserve(entry.target);
//         }
//       });
//     }, observerOptions);

//     const elements = document.querySelectorAll('.footer-animate');
//     elements.forEach(el => observer.observe(el));

//     return () => observer.disconnect();
//   }, []);

//   const quickLinks = [
//     { name: "Home", href: "#home", icon: "🏠" },
//     { name: "About", href: "#about", icon: "👤" },
//     { name: "Education", href: "#education", icon: "🎓" },
//     { name: "Experience", href: "#experience", icon: "💼" },
//     { name: "Projects", href: "#projects", icon: "🚀" },
//     { name: "Contact", href: "#contact", icon: "📧" },
//   ];

//   const socialLinks = [
//     { name: "Portfolio", url: "https://adityacoders.netlify.app/", icon: "🌐", color: "#00d9ff" },
//     { name: "LinkedIn", url: "https://www.linkedin.com/in/aditya-kumar-b8756b254", icon: "💼", color: "#0077b5" },
//     { name: "GitHub", url: "https://github.com/Aditya-coders", icon: "🐙", color: "#ffffff" },
//     { name: "Email", url: "#contact", icon: "📩", color: "#ff6b6b" },
//   ];

//   const currentYear = new Date().getFullYear();

//   return (
//     <footer className="footer" ref={footerRef}>
//       {/* Animated gradient background */}
//       <div className="footer-bg">
//         <div className="bg-gradient-1"></div>
//         <div className="bg-gradient-2"></div>
//       </div>

//       {/* Decorative top line */}
//       <div className="footer-top-line"></div>

//       <div className="footer-container">
//         <div className="footer-top">
//           {/* Brand Section */}
//           <div className="footer-brand footer-animate">
//             <div className="brand-icon">
//               <div className="brand-glow"></div>
//               <span className="brand-emoji">✨</span>
//             </div>
//             <h2>
//               <span>Aditya</span>
//               <span className="brand-dot">.</span>
//               <span className="brand-text">Portfolio</span>
//             </h2>
//             <div className="brand-line"></div>
//             <p>
//               Passionate MERN Stack Developer crafting responsive websites,
//               Flutter apps, and modern digital experiences with creativity and
//               innovation.
//             </p>
//             <div className="brand-stats">
//               <div className="brand-stat">
//                 <span className="stat-value">15+</span>
//                 <span className="stat-label">Projects</span>
//               </div>
//               <div className="brand-stat">
//                 <span className="stat-value">3+</span>
//                 <span className="stat-label">Years</span>
//               </div>
//               <div className="brand-stat">
//                 <span className="stat-value">100%</span>
//                 <span className="stat-label">Dedication</span>
//               </div>
//             </div>
//           </div>

//           {/* Quick Links Section */}
//           <div className="footer-links footer-animate">
//             <h3>
//               <span className="link-icon">🔗</span>
//               Quick Links
//               <span className="heading-line"></span>
//             </h3>
//             <ul>
//               {quickLinks.map((link, index) => (
//                 <li key={index}>
//                   <a href={link.href} className="link-item">
//                     <span className="link-dot"></span>
//                     <span className="link-icon-small">{link.icon}</span>
//                     {link.name}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Contact Section */}
//           <div className="footer-contact footer-animate">
//             <h3>
//               <span className="contact-icon">📞</span>
//               Get In Touch
//               <span className="heading-line"></span>
//             </h3>
//             <div className="contact-info">
//               <div className="contact-item">
//                 <div className="contact-icon-wrapper email-icon">
//                   <span>📧</span>
//                 </div>
//                 <div className="contact-details">
//                   <span className="contact-label">Email</span>
//                   <a href="mailto:kumaraditya55513@gmail.com">kumaraditya55513@gmail.com</a>
//                 </div>
//               </div>

//               <div className="contact-item">
//                 <div className="contact-icon-wrapper phone-icon">
//                   <span>📞</span>
//                 </div>
//                 <div className="contact-details">
//                   <span className="contact-label">Phone</span>
//                   <a href="tel:+917061827943">+91 7061827943</a>
//                 </div>
//               </div>

//               <div className="contact-item">
//                 <div className="contact-icon-wrapper location-icon">
//                   <span>📍</span>
//                 </div>
//                 <div className="contact-details">
//                   <span className="contact-label">Location</span>
//                   <span>Jharkhand, India</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Social Section */}
//         <div className="footer-social-wrapper footer-animate">
//           <div className="social-decoration">
//             <span className="social-line"></span>
//             <span className="social-text">Follow Me</span>
//             <span className="social-line"></span>
//           </div>
//           <div className="footer-social">
//             {socialLinks.map((social, index) => (
//               <a
//                 key={index}
//                 href={social.url}
//                 target="_blank"
//                 rel="noreferrer"
//                 aria-label={social.name}
//                 className="social-icon"
//                 style={{ '--hover-color': social.color }}
//               >
//                 <span className="social-emoji">{social.icon}</span>
//                 <span className="social-tooltip">{social.name}</span>
//               </a>
//             ))}
//           </div>
//         </div>

//         {/* Bottom Section */}
//         <div className="footer-bottom footer-animate">
//           <div className="bottom-decoration">
//             <div className="bottom-dots">
//               <span></span><span></span><span></span><span></span><span></span>
//             </div>
//           </div>
//           <p>
//             © {currentYear} Aditya Portfolio | Designed & Developed with 
//             <span className="heart-icon"> ❤️ </span> 
//             by Aditya Kumar
//           </p>
//           <div className="footer-credits">
//             <span>✨ Crafted with Passion</span>
//             <span className="credit-dot">•</span>
//             <span>🚀 Always Learning</span>
//           </div>
//         </div>
//       </div>

//       {/* Decorative particles */}
//       <div className="footer-particles">
//         {[...Array(15)].map((_, i) => (
//           <div key={i} className="particle" style={{
//             '--delay': `${i * 0.5}s`,
//             '--duration': `${3 + (i % 5)}s`,
//             '--x': `${Math.random() * 100}%`
//           }}></div>
//         ))}
//       </div>
//     </footer>
//   );
// };

// export default Footer;


// Footer.jsx
import React, { useEffect, useRef } from "react";
import "./Footer.css";

const Footer = () => {
  const footerRef = useRef(null);

  useEffect(() => {
    // Add scroll reveal animation
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('footer-visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.footer-animate');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const quickLinks = [
    { name: "Home", href: "#home", icon: "🏠" },
    { name: "About", href: "#about", icon: "👤" },
    { name: "Education", href: "#education", icon: "🎓" },
    { name: "Experience", href: "#experience", icon: "💼" },
    { name: "Projects", href: "#projects", icon: "🚀" },
    { name: "Contact", href: "#contact", icon: "📧" },
  ];

  const socialLinks = [
    { name: "Portfolio", url: "https://adityacoders.netlify.app/", icon: "🌐", color: "#00d9ff" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/aditya-kumar-b8756b254", icon: "💼", color: "#0077b5" },
    { name: "GitHub", url: "https://github.com/Aditya-coders", icon: "🐙", color: "#ffffff" },
    { name: "Email", url: "#contact", icon: "📩", color: "#ff6b6b" },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" ref={footerRef}>
      {/* Animated gradient background */}
      <div className="footer-bg">
        <div className="bg-gradient-1"></div>
        <div className="bg-gradient-2"></div>
      </div>

      {/* Decorative top line */}
      <div className="footer-top-line"></div>

      <div className="footer-container">
        <div className="footer-top">
          {/* Brand Section */}
          <div className="footer-brand footer-animate">
            <div className="brand-icon">
              <div className="brand-glow"></div>
              <span className="brand-emoji">✨</span>
            </div>
            <h2>
              <span>Aditya</span>
              <span className="brand-dot">.</span>
              <span className="brand-text">Portfolio</span>
            </h2>
            <div className="brand-line"></div>
            <p>
              Passionate MERN Stack Developer crafting responsive websites,
              Flutter apps, and modern digital experiences with creativity and
              innovation.
            </p>
            <div className="brand-stats">
              <div className="brand-stat">
                <span className="stat-value">15+</span>
                <span className="stat-label">Projects</span>
              </div>
              <div className="brand-stat">
                <span className="stat-value">3+</span>
                <span className="stat-label">Years</span>
              </div>
              <div className="brand-stat">
                <span className="stat-value">100%</span>
                <span className="stat-label">Dedication</span>
              </div>
            </div>
          </div>

          {/* Quick Links Section */}
          <div className="footer-links footer-animate">
            <h3>
              <span className="link-icon">🔗</span>
              Quick Links
              <span className="heading-line"></span>
            </h3>
            <ul>
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="link-item">
                    <span className="link-dot"></span>
                    <span className="link-icon-small">{link.icon}</span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div className="footer-contact footer-animate">
            <h3>
              <span className="contact-icon">📞</span>
              Get In Touch
              <span className="heading-line"></span>
            </h3>
            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-icon-wrapper email-icon">
                  <span>📧</span>
                </div>
                <div className="contact-details">
                  <span className="contact-label">Email</span>
                  <a href="mailto:kumaraditya55513@gmail.com">kumaraditya55513@gmail.com</a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon-wrapper phone-icon">
                  <span>📞</span>
                </div>
                <div className="contact-details">
                  <span className="contact-label">Phone</span>
                  <a href="tel:+917061827943">+91 9801920195</a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon-wrapper location-icon">
                  <span>📍</span>
                </div>
                <div className="contact-details">
                  <span className="contact-label">Location</span>
                  <span>Jharkhand, India</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Section */}
        <div className="footer-social-wrapper footer-animate">
          <div className="social-decoration">
            <span className="social-line"></span>
            <span className="social-text">Follow Me</span>
            <span className="social-line"></span>
          </div>
          <div className="footer-social">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                aria-label={social.name}
                className="social-icon"
                style={{ '--hover-color': social.color }}
              >
                <span className="social-emoji">{social.icon}</span>
                <span className="social-tooltip">{social.name}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom footer-animate">
          <div className="bottom-decoration">
            <div className="bottom-dots">
              <span></span><span></span><span></span><span></span><span></span>
            </div>
          </div>
          <p>
            © {currentYear} Aditya Portfolio | Designed & Developed with 
            <span className="heart-icon"> ❤️ </span> 
            by Aditya Kumar
          </p>
          <div className="footer-credits">
            <span>✨ Crafted with Passion</span>
            <span className="credit-dot">•</span>
            <span>🚀 Always Learning</span>
          </div>
        </div>
      </div>

      {/* Decorative particles */}
      <div className="footer-particles">
        {[...Array(15)].map((_, i) => (
          <div key={i} className="particle" style={{
            '--delay': `${i * 0.5}s`,
            '--duration': `${3 + (i % 5)}s`,
            '--x': `${Math.random() * 100}%`
          }}></div>
        ))}
      </div>
    </footer>
  );
};

export default Footer;



