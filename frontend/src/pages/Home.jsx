






// import React, { useEffect, useRef } from 'react';
// import Typed from 'typed.js';
// import ThreeDCanvas from "../components/ThreeDCanvas";
// import "./Home.css";

// const Home = () => {
//   const typedRef = useRef(null);

//   useEffect(() => {
//     const options = {
//       strings: ["MERN Stack Developer"],
//       typeSpeed: 100,
//       backSpeed: 50,
//       backDelay: 1000,
//       startDelay: 500,
//       loop: true,
//       showCursor: true,
//       cursorChar: "|",
//     };
    
//     typedRef.current = new Typed(".typed-text", options);
    
//     return () => {
//       typedRef.current.destroy();
//     };
//   }, []);

//   return (
//     <div className="home-container">
//       <div className="home-left">
//         <p className="intro-badge">
//   <span className="wave-emoji">👋</span> Hello, I'm
// </p>

//         <h1>
//           Aditya <span>Kumar</span>
//         </h1>

//         <h2>
//           <span className="typed-text"></span>
//         </h2>

//         <p className="home-description">
//           Passionate Web Developer with strong experience in MERN Stack and
//           Flutter, building responsive, scalable, and modern digital experiences
//           with powerful UI, animations, and real-world solutions.
//         </p>

//         <div className="home-buttons">
//           <a href="#projects" className="primary-btn">
//             View Projects
//           </a>

//           <a href="#contact" className="secondary-btn">
//             Contact Me
//           </a>
//         </div>

//         <div className="home-stats">
//           <div className="stat-box">
//             <h3>15+</h3>
//             <p>Projects</p>
//           </div>

//           <div className="stat-box">
//             <h3>8.2</h3>
//             <p>CGPA</p>
//           </div>

//           <div className="stat-box">
//             <h3>400+</h3>
//             <p>Hackathon Teams</p>
//           </div>
//         </div>
//       </div>

//       <div className="home-right">
//         <div className="canvas-wrapper">
//           <ThreeDCanvas />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Home;








// Home.jsx - Updated with mobile spacing for right section
import React, { useEffect, useRef } from 'react';
import Typed from 'typed.js';
import ThreeDCanvas from "../components/ThreeDCanvas";
import "./Home.css";

const Home = () => {
  const typedRef = useRef(null);

  useEffect(() => {
    const options = {
      strings: ["MERN Stack Developer"],
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 1000,
      startDelay: 500,
      loop: true,
      showCursor: true,
      cursorChar: "|",
    };
    
    typedRef.current = new Typed(".typed-text", options);
    
    return () => {
      typedRef.current.destroy();
    };
  }, []);

  return (
    <div className="home-container">
      <div className="home-left">
        <p className="intro-badge">
          <span className="wave-emoji">👋</span> Hello, I'm
        </p>

        <h1>
          Aditya <span>Kumar</span>
        </h1>

        <h2>
          <span className="typed-text"></span>
        </h2>

        <p className="home-description">
          Passionate Web Developer with strong experience in MERN Stack and
          Flutter, building responsive, scalable, and modern digital experiences
          with powerful UI, animations, and real-world solutions.
        </p>

        <div className="home-buttons">
          <a href="#projects" className="primary-btn">
            View Projects
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>

        <div className="home-stats">
          <div className="stat-box">
            <h3>15+</h3>
            <p>Projects</p>
          </div>

          <div className="stat-box">
            <h3>8.2</h3>
            <p>CGPA</p>
          </div>

          <div className="stat-box">
            <h3>400+</h3>
            <p>Teams</p>
          </div>
        </div>
      </div>

      <div className="home-right">
        <div className="canvas-wrapper">
          <ThreeDCanvas />
        </div>
      </div>
    </div>
  );
};

export default Home;