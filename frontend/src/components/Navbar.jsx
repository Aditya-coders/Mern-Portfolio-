

// // Navbar.jsx
// import { useState, useEffect } from "react";
// import "./Navbar.css";

// const Navbar = () => {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const [activeSection, setActiveSection] = useState("home");
//   const [isVisible, setIsVisible] = useState(true);
//   const [lastScrollY, setLastScrollY] = useState(0);

//   const closeMenu = () => setMenuOpen(false);

//   // Handle Resume button click
//   const handleResumeClick = () => {
//     // You can replace this URL with your actual resume file path
//     const resumeUrl = "/resume.pdf";
    
//     // Open resume in new tab
//     window.open(resumeUrl, '_blank', 'noopener,noreferrer');
//     closeMenu();
//   };

//   useEffect(() => {
//     const handleScroll = () => {
//       const currentScrollY = window.scrollY;
//       const offset = window.scrollY;
      
//       setScrolled(offset > 50);

//       // Hide/show navbar based on scroll direction
//       if (currentScrollY > lastScrollY && currentScrollY > 100) {
//         // Scrolling down & not at top - hide navbar
//         setIsVisible(false);
//       } else {
//         // Scrolling up - show navbar
//         setIsVisible(true);
//       }
      
//       setLastScrollY(currentScrollY);

//       // Update active section based on scroll position
//       const sections = ["home", "about", "education", "experience", "projects", "contact"];
//       const current = sections.find(section => {
//         const element = document.getElementById(section);
//         if (element) {
//           const rect = element.getBoundingClientRect();
//           return rect.top <= 100 && rect.bottom >= 100;
//         }
//         return false;
//       });
//       if (current) setActiveSection(current);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [lastScrollY]);

//   return (
//     <nav className={`navbar ${scrolled ? "scrolled" : ""} ${isVisible ? "visible" : "hidden"}`}>
//       <div className="navbar-inner">
//         <a href="#home" className="logo" onClick={closeMenu}>
//           <span className="logo-bracket">&lt;</span>
//           <span className="logo-text">My</span>
//           <span className="logo-highlight">Portfolio</span>
//           <span className="logo-bracket">/&gt;</span>
//         </a>

//         <button
//           className={`menu-btn ${menuOpen ? "open" : ""}`}
//           onClick={() => setMenuOpen((prev) => !prev)}
//           aria-label="Toggle menu"
//           aria-expanded={menuOpen}
//         >
//           <div className="menu-btn-line"></div>
//           <div className="menu-btn-line"></div>
//           <div className="menu-btn-line"></div>
//         </button>

//         <div className={`nav-menu ${menuOpen ? "show" : ""}`}>
//           <ul className="nav-links">
//             {["Home", "About", "Education", "Experience", "Projects", "Contact"].map((item) => {
//               const section = item.toLowerCase();
//               return (
//                 <li key={item}>
//                   <a
//                     href={`#${section}`}
//                     className={activeSection === section ? "active" : ""}
//                     onClick={closeMenu}
//                   >
//                     {item}
//                   </a>
//                 </li>
//               );
//             })}
//           </ul>

//           <button 
//             className="resume-btn" 
//             onClick={handleResumeClick}
//             aria-label="Download Resume"
//           >
//             <span className="resume-text">Resume</span>
//             <svg className="resume-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//               <path d="M12 16L12 8M12 16L9 13M12 16L15 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
//               <path d="M20 16V18C20 19.1046 19.1046 20 18 20H6C4.89543 20 4 19.1046 4 18V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
//             </svg>
//           </button>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


import { useState, useEffect } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const offset = window.scrollY;
      
      setScrolled(offset > 50);

      // Hide/show navbar based on scroll direction
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down & not at top - hide navbar
        setIsVisible(false);
      } else {
        // Scrolling up - show navbar
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);

      // Update active section based on scroll position
      const sections = ["home", "about", "education", "experience", "projects", "contact"];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""} ${isVisible ? "visible" : "hidden"}`}>
      <div className="navbar-inner">
        <a href="#home" className="logo" onClick={closeMenu}>
          <span className="logo-bracket">&lt;</span>
          <span className="logo-text">My</span>
          <span className="logo-highlight">Portfolio</span>
          <span className="logo-bracket">/&gt;</span>
        </a>

        <button
          className={`menu-btn ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <div className="menu-btn-line"></div>
          <div className="menu-btn-line"></div>
          <div className="menu-btn-line"></div>
        </button>

        <div className={`nav-menu ${menuOpen ? "show" : ""}`}>
          <ul className="nav-links">
            {["Home", "About", "Education", "Experience", "Projects", "Contact"].map((item) => {
              const section = item.toLowerCase();
              return (
                <li key={item}>
                  <a
                    href={`#${section}`}
                    className={activeSection === section ? "active" : ""}
                    onClick={closeMenu}
                  >
                    {item}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Resume Link Updated */}
          <a 
            href="/resume.pdf" 
            className="resume-btn" 
            onClick={closeMenu}
            download="My_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="resume-text">Resume</span>
            <svg className="resume-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 16L12 8M12 16L9 13M12 16L15 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M20 16V18C20 19.1046 19.1046 20 18 20H6C4.89543 20 4 19.1046 4 18V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;