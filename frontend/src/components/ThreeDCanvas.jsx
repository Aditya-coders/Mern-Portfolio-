// // // // import { Canvas, useFrame } from "@react-three/fiber";
// // // // import { OrbitControls, Float } from "@react-three/drei";
// // // // import { useRef } from "react";

// // // // const AnimatedCube = () => {
// // // //   const cubeRef = useRef();

// // // //   useFrame(() => {
// // // //     cubeRef.current.rotation.x += 0.01;
// // // //     cubeRef.current.rotation.y += 0.01;
// // // //   });

// // // //   return (
// // // //     <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
// // // //       <mesh ref={cubeRef}>
// // // //         <boxGeometry args={[2.5, 2.5, 2.5]} />
// // // //         <meshStandardMaterial
// // // //           color="#00d9ff"
// // // //           metalness={0.7}
// // // //           roughness={0.2}
// // // //         />
// // // //       </mesh>
// // // //     </Float>
// // // //   );
// // // // };

// // // // const ThreeDCanvas = () => {
// // // //   return (
// // // //     <div style={{ width: "100%", height: "500px" }}>
// // // //       <Canvas camera={{ position: [0, 0, 7] }}>
// // // //         <ambientLight intensity={1.5} />
// // // //         <directionalLight position={[2, 2, 5]} />
// // // //         <pointLight position={[-2, -2, -2]} intensity={2} />

// // // //         <AnimatedCube />

// // // //         <OrbitControls enableZoom={false} />
// // // //       </Canvas>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default ThreeDCanvas;







// // // import profileImage from "../assets/profile.png";

// // // const ThreeDCanvas = () => {
// // //   return (
// // //     <div className="hero-portrait-wrap">
// // //       <div className="hero-portrait-orb orb-1"></div>
// // //       <div className="hero-portrait-orb orb-2"></div>
// // //       <div className="hero-portrait-orb orb-3"></div>

// // //       <div className="hero-portrait-card">
// // //         <div className="portrait-frame">
// // //           <img
// // //             src={profileImage}
// // //             alt="Aditya Kumar"
// // //             className="hero-portrait-image"
// // //           />
// // //           <div className="portrait-glow"></div>
// // //         </div>
// // //       </div>

// // //       <style>{`
// // //         .hero-portrait-wrap {
// // //           width: 100%;
// // //           height: 100%;
// // //           min-height: 520px;
// // //           display: flex;
// // //           align-items: center;
// // //           justify-content: center;
// // //           position: relative;
// // //           overflow: hidden;
// // //           border-radius: 32px;
// // //           background:
// // //             radial-gradient(circle at 20% 20%, rgba(0, 217, 255, 0.10), transparent 28%),
// // //             radial-gradient(circle at 80% 30%, rgba(56, 189, 248, 0.10), transparent 24%),
// // //             radial-gradient(circle at center, rgba(15, 23, 42, 0.55), rgba(2, 6, 23, 0.95));
// // //         }

// // //         .hero-portrait-card {
// // //           width: min(100%, 420px);
// // //           height: 470px;
// // //           padding: 16px;
// // //           border-radius: 30px;
// // //           background: linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03));
// // //           border: 1px solid rgba(0, 217, 255, 0.18);
// // //           box-shadow:
// // //             0 24px 60px rgba(0, 0, 0, 0.35),
// // //             0 0 40px rgba(0, 217, 255, 0.12);
// // //           backdrop-filter: blur(14px);
// // //           position: relative;
// // //           z-index: 2;
// // //           animation: floatCard 4.5s ease-in-out infinite;
// // //         }

// // //         .portrait-frame {
// // //           width: 100%;
// // //           height: 100%;
// // //           border-radius: 22px;
// // //           overflow: hidden;
// // //           position: relative;
// // //           background: #0b1120;
// // //         }

// // //         .hero-portrait-image {
// // //           width: 100%;
// // //           height: 100%;
// // //           object-fit: cover;
// // //           object-position: center top;
// // //           display: block;
// // //           transform: scale(1.02);
// // //           transition: transform 0.5s ease;
// // //         }

// // //         .hero-portrait-card:hover .hero-portrait-image {
// // //           transform: scale(1.06);
// // //         }

// // //         .portrait-glow {
// // //           position: absolute;
// // //           inset: 0;
// // //           background: linear-gradient(
// // //             to top,
// // //             rgba(2, 6, 23, 0.42),
// // //             rgba(2, 6, 23, 0.08),
// // //             transparent
// // //           );
// // //           pointer-events: none;
// // //         }

// // //         .hero-portrait-orb {
// // //           position: absolute;
// // //           border-radius: 50%;
// // //           pointer-events: none;
// // //           filter: blur(2px);
// // //           opacity: 0.7;
// // //           animation: orbFloat 6s ease-in-out infinite;
// // //         }

// // //         .orb-1 {
// // //           width: 180px;
// // //           height: 180px;
// // //           top: 18px;
// // //           left: 16px;
// // //           background: radial-gradient(circle, rgba(0, 217, 255, 0.16), transparent 65%);
// // //         }

// // //         .orb-2 {
// // //           width: 220px;
// // //           height: 220px;
// // //           right: 10px;
// // //           top: 30%;
// // //           background: radial-gradient(circle, rgba(56, 189, 248, 0.14), transparent 68%);
// // //           animation-delay: 1s;
// // //         }

// // //         .orb-3 {
// // //           width: 140px;
// // //           height: 140px;
// // //           bottom: 20px;
// // //           left: 28%;
// // //           background: radial-gradient(circle, rgba(96, 165, 250, 0.14), transparent 66%);
// // //           animation-delay: 2s;
// // //         }

// // //         @keyframes floatCard {
// // //           0%, 100% { transform: translateY(0px); }
// // //           50% { transform: translateY(-10px); }
// // //         }

// // //         @keyframes orbFloat {
// // //           0%, 100% { transform: translateY(0px) scale(1); }
// // //           50% { transform: translateY(-12px) scale(1.05); }
// // //         }

// // //         @media (max-width: 992px) {
// // //           .hero-portrait-wrap {
// // //             min-height: 430px;
// // //           }

// // //           .hero-portrait-card {
// // //             width: min(100%, 360px);
// // //             height: 410px;
// // //           }
// // //         }

// // //         @media (max-width: 640px) {
// // //           .hero-portrait-wrap {
// // //             min-height: 340px;
// // //             border-radius: 24px;
// // //           }

// // //           .hero-portrait-card {
// // //             width: min(100%, 280px);
// // //             height: 320px;
// // //             border-radius: 22px;
// // //             padding: 12px;
// // //           }

// // //           .hero-portrait-card {
// // //             animation-duration: 5.5s;
// // //           }

// // //           .orb-1 {
// // //             width: 120px;
// // //             height: 120px;
// // //           }

// // //           .orb-2 {
// // //             width: 150px;
// // //             height: 150px;
// // //           }

// // //           .orb-3 {
// // //             width: 100px;
// // //             height: 100px;
// // //           }
// // //         }
// // //       `}</style>
// // //     </div>
// // //   );
// // // };

// // // export default ThreeDCanvas;




// import profileImage from "../assets/profile.png";
// import { useEffect, useRef } from "react";

// const ThreeDCanvas = () => {
//   const portraitRef = useRef(null);
//   const orbsRef = useRef([]);

//   useEffect(() => {
//     // Mouse move parallax effect
//     const handleMouseMove = (e) => {
//       const wrap = document.querySelector('.hero-portrait-wrap');
//       if (!wrap) return;
      
//       const rect = wrap.getBoundingClientRect();
//       const x = (e.clientX - rect.left) / rect.width - 0.5;
//       const y = (e.clientY - rect.top) / rect.height - 0.5;
      
//       const card = document.querySelector('.hero-portrait-card');
//       if (card) {
//         card.style.transform = `perspective(1000px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(${-y * 8}px)`;
//       }
      
//       // Parallax for orbs
//       const orbs = document.querySelectorAll('.hero-portrait-orb');
//       orbs.forEach((orb, index) => {
//         const speed = 20 + index * 10;
//         orb.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
//       });
//     };
    
//     const wrap = document.querySelector('.hero-portrait-wrap');
//     if (wrap) {
//       wrap.addEventListener('mousemove', handleMouseMove);
//       wrap.addEventListener('mouseleave', () => {
//         const card = document.querySelector('.hero-portrait-card');
//         if (card) {
//           card.style.transform = '';
//         }
//         const orbs = document.querySelectorAll('.hero-portrait-orb');
//         orbs.forEach((orb) => {
//           orb.style.transform = '';
//         });
//       });
//     }
    
//     return () => {
//       if (wrap) {
//         wrap.removeEventListener('mousemove', handleMouseMove);
//       }
//     };
//   }, []);

//   return (
//     <div className="hero-portrait-wrap">
//       {/* Animated gradient background */}
//       <div className="hero-bg-gradient"></div>
      
//       {/* Floating orbs */}
//       <div className="hero-portrait-orb orb-1" ref={el => orbsRef.current[0] = el}></div>
//       <div className="hero-portrait-orb orb-2" ref={el => orbsRef.current[1] = el}></div>
//       <div className="hero-portrait-orb orb-3" ref={el => orbsRef.current[2] = el}></div>
//       <div className="hero-portrait-orb orb-4"></div>
      
//       {/* Particle dots */}
//       <div className="particle-dots">
//         {[...Array(30)].map((_, i) => (
//           <div key={i} className="particle-dot" style={{ 
//             '--delay': `${i * 0.2}s`,
//             '--x': `${Math.random() * 100}%`,
//             '--y': `${Math.random() * 100}%`
//           }}></div>
//         ))}
//       </div>
      
//       {/* Main card */}
//       <div className="hero-portrait-card" ref={portraitRef}>
//         <div className="card-shine"></div>
//         <div className="portrait-frame">
//           <img
//             src={profileImage}
//             alt="Aditya Kumar"
//             className="hero-portrait-image"
//           />
//           <div className="portrait-glow"></div>
//           <div className="portrait-overlay"></div>
//         </div>
        
//         {/* Decorative corner accents */}
//         <div className="corner-accent corner-tl"></div>
//         <div className="corner-accent corner-tr"></div>
//         <div className="corner-accent corner-bl"></div>
//         <div className="corner-accent corner-br"></div>
//       </div>
      
//       {/* Pulse ring */}
//       <div className="pulse-ring"></div>
      
//       <style>{`
//         .hero-portrait-wrap {
//           width: 100%;
//           height: 100%;
//           min-height: 520px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           position: relative;
//           overflow: hidden;
//           border-radius: 32px;
//           background: radial-gradient(circle at 20% 20%, rgba(0, 217, 255, 0.10), transparent 28%),
//                       radial-gradient(circle at 80% 30%, rgba(56, 189, 248, 0.10), transparent 24%),
//                       radial-gradient(circle at center, rgba(15, 23, 42, 0.55), rgba(2, 6, 23, 0.95));
//           transition: all 0.3s ease;
//         }
        
//         /* Animated gradient background */
//         .hero-bg-gradient {
//           position: absolute;
//           inset: 0;
//           background: linear-gradient(
//             45deg,
//             transparent 0%,
//             rgba(0, 217, 255, 0.03) 25%,
//             rgba(0, 217, 255, 0.05) 50%,
//             rgba(0, 217, 255, 0.03) 75%,
//             transparent 100%
//           );
//           background-size: 200% 200%;
//           animation: gradientShift 8s ease-in-out infinite;
//           pointer-events: none;
//         }
        
//         @keyframes gradientShift {
//           0%, 100% { background-position: 0% 0%; }
//           50% { background-position: 100% 100%; }
//         }
        
//         /* Main card */
//         .hero-portrait-card {
//           width: min(100%, 420px);
//           height: 470px;
//           padding: 16px;
//           border-radius: 30px;
//           background: linear-gradient(145deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03));
//           border: 1px solid rgba(0, 217, 255, 0.18);
//           box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35), 0 0 40px rgba(0, 217, 255, 0.12);
//           backdrop-filter: blur(14px);
//           position: relative;
//           z-index: 10;
//           animation: floatCard 4.5s ease-in-out infinite;
//           transition: all 0.3s ease;
//           cursor: pointer;
//         }
        
//         /* Card shine effect */
//         .card-shine {
//           position: absolute;
//           inset: 0;
//           border-radius: 30px;
//           background: linear-gradient(
//             135deg,
//             rgba(255, 255, 255, 0.1) 0%,
//             transparent 30%,
//             transparent 70%,
//             rgba(255, 255, 255, 0.05) 100%
//           );
//           pointer-events: none;
//           opacity: 0;
//           transition: opacity 0.5s ease;
//         }
        
//         .hero-portrait-card:hover .card-shine {
//           opacity: 1;
//         }
        
//         /* Corner accents */
//         .corner-accent {
//           position: absolute;
//           width: 40px;
//           height: 40px;
//           pointer-events: none;
//           opacity: 0.6;
//           transition: all 0.3s ease;
//         }
        
//         .corner-tl {
//           top: 10px;
//           left: 10px;
//           border-top: 2px solid rgba(0, 217, 255, 0.4);
//           border-left: 2px solid rgba(0, 217, 255, 0.4);
//           border-radius: 8px 0 0 0;
//         }
        
//         .corner-tr {
//           top: 10px;
//           right: 10px;
//           border-top: 2px solid rgba(0, 217, 255, 0.4);
//           border-right: 2px solid rgba(0, 217, 255, 0.4);
//           border-radius: 0 8px 0 0;
//         }
        
//         .corner-bl {
//           bottom: 10px;
//           left: 10px;
//           border-bottom: 2px solid rgba(0, 217, 255, 0.4);
//           border-left: 2px solid rgba(0, 217, 255, 0.4);
//           border-radius: 0 0 0 8px;
//         }
        
//         .corner-br {
//           bottom: 10px;
//           right: 10px;
//           border-bottom: 2px solid rgba(0, 217, 255, 0.4);
//           border-right: 2px solid rgba(0, 217, 255, 0.4);
//           border-radius: 0 0 8px 0;
//         }
        
//         .hero-portrait-card:hover .corner-accent {
//           opacity: 1;
//           width: 50px;
//           height: 50px;
//           border-color: rgba(0, 217, 255, 0.8);
//         }
        
//         /* Portrait frame */
//         .portrait-frame {
//           width: 100%;
//           height: 100%;
//           border-radius: 22px;
//           overflow: hidden;
//           position: relative;
//           background: #0b1120;
//         }
        
//         .hero-portrait-image {
//           width: 100%;
//           height: 100%;
//           object-fit: cover;
//           object-position: center top;
//           display: block;
//           transform: scale(1.02);
//           transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
//         }
        
//         .hero-portrait-card:hover .hero-portrait-image {
//           transform: scale(1.08);
//         }
        
//         .portrait-glow {
//           position: absolute;
//           inset: 0;
//           background: linear-gradient(
//             to top,
//             rgba(2, 6, 23, 0.52),
//             rgba(2, 6, 23, 0.08),
//             transparent
//           );
//           pointer-events: none;
//           transition: opacity 0.3s ease;
//         }
        
//         .portrait-overlay {
//           position: absolute;
//           inset: 0;
//           background: radial-gradient(circle at center, transparent 40%, rgba(0, 217, 255, 0.08));
//           pointer-events: none;
//           opacity: 0;
//           transition: opacity 0.4s ease;
//         }
        
//         .hero-portrait-card:hover .portrait-overlay {
//           opacity: 1;
//         }
        
//         /* Floating orbs */
//         .hero-portrait-orb {
//           position: absolute;
//           border-radius: 50%;
//           pointer-events: none;
//           filter: blur(2px);
//           opacity: 0.7;
//           animation: orbFloat 6s ease-in-out infinite;
//           transition: transform 0.1s ease-out;
//         }
        
//         .orb-1 {
//           width: 180px;
//           height: 180px;
//           top: 18px;
//           left: 16px;
//           background: radial-gradient(circle, rgba(0, 217, 255, 0.18), transparent 65%);
//           animation-delay: 0s;
//         }
        
//         .orb-2 {
//           width: 220px;
//           height: 220px;
//           right: 10px;
//           top: 30%;
//           background: radial-gradient(circle, rgba(56, 189, 248, 0.14), transparent 68%);
//           animation-delay: 1s;
//         }
        
//         .orb-3 {
//           width: 140px;
//           height: 140px;
//           bottom: 20px;
//           left: 28%;
//           background: radial-gradient(circle, rgba(96, 165, 250, 0.14), transparent 66%);
//           animation-delay: 2s;
//         }
        
//         .orb-4 {
//           width: 100px;
//           height: 100px;
//           top: 60%;
//           right: 20%;
//           background: radial-gradient(circle, rgba(0, 255, 200, 0.12), transparent 70%);
//           animation-delay: 3s;
//           animation-duration: 8s;
//         }
        
//         /* Particle dots */
//         .particle-dots {
//           position: absolute;
//           inset: 0;
//           pointer-events: none;
//         }
        
//         .particle-dot {
//           position: absolute;
//           width: 2px;
//           height: 2px;
//           background: rgba(0, 217, 255, 0.6);
//           border-radius: 50%;
//           left: var(--x);
//           top: var(--y);
//           animation: particleFloat 3s ease-in-out infinite;
//           animation-delay: var(--delay);
//         }
        
//         @keyframes particleFloat {
//           0%, 100% {
//             opacity: 0;
//             transform: translateY(0) scale(1);
//           }
//           50% {
//             opacity: 1;
//             transform: translateY(-20px) scale(1.5);
//           }
//         }
        
//         /* Pulse ring */
//         .pulse-ring {
//           position: absolute;
//           width: 100%;
//           height: 100%;
//           border-radius: 32px;
//           pointer-events: none;
//           animation: pulseRing 3s ease-in-out infinite;
//         }
        
//         @keyframes pulseRing {
//           0%, 100% {
//             box-shadow: 0 0 0 0 rgba(0, 217, 255, 0);
//           }
//           50% {
//             box-shadow: 0 0 0 15px rgba(0, 217, 255, 0.05);
//           }
//         }
        
//         /* Animations */
//         @keyframes floatCard {
//           0%, 100% { 
//             transform: translateY(0px) rotateX(0deg) rotateY(0deg); 
//           }
//           50% { 
//             transform: translateY(-12px) rotateX(2deg) rotateY(2deg); 
//           }
//         }
        
//         @keyframes orbFloat {
//           0%, 100% { 
//             transform: translateY(0px) scale(1); 
//           }
//           50% { 
//             transform: translateY(-15px) scale(1.08); 
//           }
//         }
        
//         /* Responsive */
//         @media (max-width: 992px) {
//           .hero-portrait-wrap {
//             min-height: 430px;
//           }
//           .hero-portrait-card {
//             width: min(100%, 360px);
//             height: 410px;
//           }
//           .corner-accent {
//             width: 30px;
//             height: 30px;
//           }
//           .hero-portrait-card:hover .corner-accent {
//             width: 40px;
//             height: 40px;
//           }
//         }
        
//         @media (max-width: 640px) {
//           .hero-portrait-wrap {
//             min-height: 340px;
//             border-radius: 24px;
//           }
//           .hero-portrait-card {
//             width: min(100%, 280px);
//             height: 320px;
//             border-radius: 22px;
//             padding: 12px;
//           }
//           .hero-portrait-card {
//             animation-duration: 5.5s;
//           }
//           .orb-1 {
//             width: 120px;
//             height: 120px;
//           }
//           .orb-2 {
//             width: 150px;
//             height: 150px;
//           }
//           .orb-3 {
//             width: 100px;
//             height: 100px;
//           }
//           .orb-4 {
//             width: 70px;
//             height: 70px;
//           }
//           .corner-accent {
//             width: 25px;
//             height: 25px;
//           }
//           .corner-tl, .corner-tr, .corner-bl, .corner-br {
//             border-width: 1.5px;
//           }
//         }
        
//         /* Loading animation */
//         @keyframes shimmer {
//           0% {
//             background-position: -200% 0;
//           }
//           100% {
//             background-position: 200% 0;
//           }
//         }
//       `}</style>
//     </div>
//   );
// };

// export default ThreeDCanvas;








import profileImage from "../assets/profile.png";
import { useEffect, useRef } from "react";

const ThreeDCanvas = () => {
  const portraitRef = useRef(null);
  const orbsRef = useRef([]);

  useEffect(() => {
    // Mouse move parallax effect
    const handleMouseMove = (e) => {
      const wrap = document.querySelector('.hero-portrait-wrap');
      if (!wrap) return;
      
      const rect = wrap.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      
      const card = document.querySelector('.hero-portrait-card');
      if (card) {
        card.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(${-y * 10}px)`;
      }
      
      // Parallax for orbs
      const orbs = document.querySelectorAll('.hero-portrait-orb');
      orbs.forEach((orb, index) => {
        const speed = 25 + index * 15;
        orb.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
      });
    };
    
    const wrap = document.querySelector('.hero-portrait-wrap');
    if (wrap) {
      wrap.addEventListener('mousemove', handleMouseMove);
      wrap.addEventListener('mouseleave', () => {
        const card = document.querySelector('.hero-portrait-card');
        if (card) {
          card.style.transform = '';
        }
        const orbs = document.querySelectorAll('.hero-portrait-orb');
        orbs.forEach((orb) => {
          orb.style.transform = '';
        });
      });
    }
    
    return () => {
      if (wrap) {
        wrap.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  return (
    <div className="hero-portrait-wrap">
      {/* Animated gradient background */}
      <div className="hero-bg-gradient"></div>
      <div className="hero-bg-gradient-2"></div>
      
      {/* Floating orbs */}
      <div className="hero-portrait-orb orb-1" ref={el => orbsRef.current[0] = el}></div>
      <div className="hero-portrait-orb orb-2" ref={el => orbsRef.current[1] = el}></div>
      <div className="hero-portrait-orb orb-3" ref={el => orbsRef.current[2] = el}></div>
      <div className="hero-portrait-orb orb-4" ref={el => orbsRef.current[3] = el}></div>
      <div className="hero-portrait-orb orb-5"></div>
      
      {/* Particle dots */}
      <div className="particle-dots">
        {[...Array(40)].map((_, i) => (
          <div key={i} className="particle-dot" style={{ 
            '--delay': `${i * 0.15}s`,
            '--duration': `${2 + (i % 4)}s`,
            '--x': `${Math.random() * 100}%`,
            '--y': `${Math.random() * 100}%`
          }}></div>
        ))}
      </div>
      
      {/* Sparkle effects */}
      <div className="sparkle-container">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="sparkle" style={{
            '--delay': `${i * 0.5}s`,
            '--x': `${Math.random() * 100}%`,
            '--y': `${Math.random() * 100}%`
          }}>✨</div>
        ))}
      </div>
      
      {/* Main card */}
      <div className="hero-portrait-card" ref={portraitRef}>
        <div className="card-shine"></div>
        <div className="card-border-glow"></div>
        
        {/* Inner lining */}
        <div className="card-inner-lining"></div>
        
        <div className="portrait-frame">
          <img
            src={profileImage}
            alt="Aditya Kumar"
            className="hero-portrait-image"
          />
          <div className="portrait-glow"></div>
          <div className="portrait-overlay"></div>
          
          {/* Floating badge */}
          <div className="floating-badge">
            <span className="badge-icon">✨</span>
            <span className="badge-text">Available</span>
          </div>
        </div>
        
        {/* Decorative corner accents */}
        <div className="corner-accent corner-tl"></div>
        <div className="corner-accent corner-tr"></div>
        <div className="corner-accent corner-bl"></div>
        <div className="corner-accent corner-br"></div>
        
        {/* Center dot decoration */}
        <div className="center-decoration"></div>
      </div>
      
      {/* Pulse ring */}
      <div className="pulse-ring"></div>
      
      {/* Scan line effect */}
      <div className="scan-line"></div>
      
      <style>{`
        .hero-portrait-wrap {
          width: 100%;
          height: 100%;
          min-height: 550px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          border-radius: 36px;
          background: radial-gradient(circle at 20% 20%, rgba(0, 217, 255, 0.12), transparent 30%),
                      radial-gradient(circle at 80% 30%, rgba(56, 189, 248, 0.1), transparent 28%),
                      radial-gradient(circle at 40% 70%, rgba(78, 205, 196, 0.08), transparent 35%),
                      radial-gradient(circle at center, rgba(15, 23, 42, 0.6), rgba(2, 6, 23, 0.98));
          transition: all 0.3s ease;
        }
        
        /* Animated gradient backgrounds */
        .hero-bg-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            45deg,
            transparent 0%,
            rgba(0, 217, 255, 0.04) 25%,
            rgba(0, 217, 255, 0.06) 50%,
            rgba(0, 217, 255, 0.04) 75%,
            transparent 100%
          );
          background-size: 200% 200%;
          animation: gradientShift 8s ease-in-out infinite;
          pointer-events: none;
        }
        
        .hero-bg-gradient-2 {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 50% 50%, rgba(0, 217, 255, 0.05), transparent 70%);
          animation: pulseBg 4s ease-in-out infinite;
          pointer-events: none;
        }
        
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 0%; }
          50% { background-position: 100% 100%; }
        }
        
        @keyframes pulseBg {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.2); }
        }
        
        /* Main card */
        .hero-portrait-card {
          width: min(100%, 440px);
          height: 490px;
          padding: 20px;
          border-radius: 32px;
          background: linear-gradient(145deg, rgba(255,255,255,0.1), rgba(255,255,255,0.03));
          border: 1px solid rgba(0, 217, 255, 0.25);
          box-shadow: 0 30px 70px rgba(0, 0, 0, 0.4), 0 0 50px rgba(0, 217, 255, 0.15);
          backdrop-filter: blur(16px);
          position: relative;
          z-index: 10;
          animation: floatCard 5s ease-in-out infinite;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
        }
        
        @keyframes floatCard {
          0%, 100% { 
            transform: translateY(0px) rotateX(0deg) rotateY(0deg); 
          }
          50% { 
            transform: translateY(-15px) rotateX(3deg) rotateY(3deg); 
          }
        }
        
        /* Card inner lining */
        .card-inner-lining {
          position: absolute;
          inset: 10px;
          border-radius: 24px;
          border: 1px solid rgba(0, 217, 255, 0.15);
          pointer-events: none;
          transition: all 0.4s ease;
        }
        
        .hero-portrait-card:hover .card-inner-lining {
          border-color: rgba(0, 217, 255, 0.35);
          box-shadow: 0 0 20px rgba(0, 217, 255, 0.1);
        }
        
        /* Card border glow */
        .card-border-glow {
          position: absolute;
          inset: -2px;
          border-radius: 34px;
          background: linear-gradient(135deg, rgba(0, 217, 255, 0.3), rgba(0, 119, 255, 0.1), transparent);
          opacity: 0;
          transition: opacity 0.4s ease;
          pointer-events: none;
          filter: blur(4px);
        }
        
        .hero-portrait-card:hover .card-border-glow {
          opacity: 0.6;
        }
        
        /* Card shine effect */
        .card-shine {
          position: absolute;
          inset: 0;
          border-radius: 32px;
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.12) 0%,
            transparent 30%,
            transparent 70%,
            rgba(255, 255, 255, 0.06) 100%
          );
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.5s ease;
        }
        
        .hero-portrait-card:hover .card-shine {
          opacity: 1;
        }
        
        /* Corner accents */
        .corner-accent {
          position: absolute;
          width: 45px;
          height: 45px;
          pointer-events: none;
          opacity: 0.5;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          z-index: 2;
        }
        
        .corner-tl {
          top: 12px;
          left: 12px;
          border-top: 2.5px solid rgba(0, 217, 255, 0.5);
          border-left: 2.5px solid rgba(0, 217, 255, 0.5);
          border-radius: 12px 0 0 0;
        }
        
        .corner-tr {
          top: 12px;
          right: 12px;
          border-top: 2.5px solid rgba(0, 217, 255, 0.5);
          border-right: 2.5px solid rgba(0, 217, 255, 0.5);
          border-radius: 0 12px 0 0;
        }
        
        .corner-bl {
          bottom: 12px;
          left: 12px;
          border-bottom: 2.5px solid rgba(0, 217, 255, 0.5);
          border-left: 2.5px solid rgba(0, 217, 255, 0.5);
          border-radius: 0 0 0 12px;
        }
        
        .corner-br {
          bottom: 12px;
          right: 12px;
          border-bottom: 2.5px solid rgba(0, 217, 255, 0.5);
          border-right: 2.5px solid rgba(0, 217, 255, 0.5);
          border-radius: 0 0 12px 0;
        }
        
        .hero-portrait-card:hover .corner-accent {
          opacity: 1;
          width: 55px;
          height: 55px;
          border-color: #00d9ff;
          box-shadow: 0 0 15px rgba(0, 217, 255, 0.3);
        }
        
        .hero-portrait-card:hover .corner-tl {
          border-radius: 16px 0 0 0;
        }
        
        .hero-portrait-card:hover .corner-tr {
          border-radius: 0 16px 0 0;
        }
        
        .hero-portrait-card:hover .corner-bl {
          border-radius: 0 0 0 16px;
        }
        
        .hero-portrait-card:hover .corner-br {
          border-radius: 0 0 16px 0;
        }
        
        /* Center decoration */
        .center-decoration {
          position: absolute;
          bottom: 20px;
          left: 50%;
          transform: translateX(-50%);
          width: 40px;
          height: 2px;
          background: linear-gradient(90deg, transparent, #00d9ff, #7ee7ff, #00d9ff, transparent);
          border-radius: 2px;
          opacity: 0;
          transition: all 0.4s ease;
        }
        
        .hero-portrait-card:hover .center-decoration {
          opacity: 1;
          width: 60px;
        }
        
        /* Portrait frame */
        .portrait-frame {
          width: 100%;
          height: 100%;
          border-radius: 26px;
          overflow: hidden;
          position: relative;
          background: linear-gradient(135deg, #0b1120, #0f172a);
        }
        
        .hero-portrait-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
          display: block;
          transform: scale(1.02);
          transition: transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
          filter: brightness(1.02) contrast(1.05);
        }
        
        .hero-portrait-card:hover .hero-portrait-image {
          transform: scale(1.1);
        }
        
        .portrait-glow {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(2, 6, 23, 0.6),
            rgba(2, 6, 23, 0.1),
            transparent 60%
          );
          pointer-events: none;
          transition: opacity 0.3s ease;
        }
        
        .portrait-overlay {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, transparent 40%, rgba(0, 217, 255, 0.12));
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.5s ease;
        }
        
        .hero-portrait-card:hover .portrait-overlay {
          opacity: 1;
        }
        
        /* Floating badge */
        .floating-badge {
          position: absolute;
          bottom: 20px;
          right: 20px;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(12px);
          border-radius: 40px;
          border: 1px solid rgba(0, 217, 255, 0.3);
          animation: badgeFloat 3s ease-in-out infinite;
          z-index: 2;
        }
        
        @keyframes badgeFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        
        .badge-icon {
          font-size: 14px;
          animation: sparkle 1.5s ease-in-out infinite;
        }
        
        @keyframes sparkle {
          0%, 100% { opacity: 0.6; transform: scale(0.9); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        
        .badge-text {
          font-size: 12px;
          color: #00d9ff;
          font-weight: 600;
          letter-spacing: 0.5px;
        }
        
        /* Floating orbs */
        .hero-portrait-orb {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
          filter: blur(3px);
          opacity: 0.6;
          animation: orbFloat 7s ease-in-out infinite;
          transition: transform 0.15s ease-out;
        }
        
        .orb-1 {
          width: 200px;
          height: 200px;
          top: 10px;
          left: -30px;
          background: radial-gradient(circle, rgba(0, 217, 255, 0.2), transparent 65%);
          animation-delay: 0s;
        }
        
        .orb-2 {
          width: 250px;
          height: 250px;
          right: -50px;
          top: 20%;
          background: radial-gradient(circle, rgba(56, 189, 248, 0.16), transparent 70%);
          animation-delay: 1.5s;
        }
        
        .orb-3 {
          width: 160px;
          height: 160px;
          bottom: 10px;
          left: 20%;
          background: radial-gradient(circle, rgba(96, 165, 250, 0.15), transparent 68%);
          animation-delay: 3s;
        }
        
        .orb-4 {
          width: 120px;
          height: 120px;
          top: 50%;
          right: 15%;
          background: radial-gradient(circle, rgba(0, 255, 200, 0.12), transparent 70%);
          animation-delay: 4.5s;
          animation-duration: 9s;
        }
        
        .orb-5 {
          width: 80px;
          height: 80px;
          bottom: 30%;
          right: 30%;
          background: radial-gradient(circle, rgba(255, 107, 107, 0.1), transparent 70%);
          animation-delay: 2.5s;
          animation-duration: 8s;
        }
        
        @keyframes orbFloat {
          0%, 100% { 
            transform: translateY(0px) scale(1); 
          }
          33% { 
            transform: translateY(-20px) scale(1.1); 
          }
          66% { 
            transform: translateY(15px) scale(0.95); 
          }
        }
        
        /* Particle dots */
        .particle-dots {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }
        
        .particle-dot {
          position: absolute;
          width: 2px;
          height: 2px;
          background: radial-gradient(circle, #00d9ff, #7ee7ff);
          border-radius: 50%;
          left: var(--x);
          top: var(--y);
          animation: particleFloatAnimation var(--duration) ease-in-out infinite;
          animation-delay: var(--delay);
        }
        
        @keyframes particleFloatAnimation {
          0%, 100% {
            opacity: 0;
            transform: translateY(0) scale(1);
          }
          20% {
            opacity: 0.8;
          }
          50% {
            opacity: 1;
            transform: translateY(-30px) scale(1.5);
          }
          80% {
            opacity: 0.5;
          }
        }
        
        /* Sparkle effects */
        .sparkle-container {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }
        
        .sparkle {
          position: absolute;
          left: var(--x);
          top: var(--y);
          font-size: 12px;
          opacity: 0;
          animation: sparkleFloat 3s ease-in-out infinite;
          animation-delay: var(--delay);
        }
        
        @keyframes sparkleFloat {
          0%, 100% {
            opacity: 0;
            transform: translateY(0) scale(0.5);
          }
          25% {
            opacity: 0.8;
            transform: translateY(-10px) scale(1);
          }
          75% {
            opacity: 0.4;
            transform: translateY(-20px) scale(0.8);
          }
        }
        
        /* Pulse ring */
        .pulse-ring {
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 36px;
          pointer-events: none;
          animation: pulseRing 3s ease-in-out infinite;
        }
        
        @keyframes pulseRing {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(0, 217, 255, 0);
          }
          50% {
            box-shadow: 0 0 0 20px rgba(0, 217, 255, 0.06);
          }
        }
        
        /* Scan line effect */
        .scan-line {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, #00d9ff, #7ee7ff, #00d9ff, transparent);
          animation: scanMove 4s ease-in-out infinite;
          pointer-events: none;
          opacity: 0.5;
        }
        
        @keyframes scanMove {
          0% {
            top: 0%;
            opacity: 0;
          }
          10% {
            opacity: 0.8;
          }
          90% {
            opacity: 0.8;
          }
          100% {
            top: 100%;
            opacity: 0;
          }
        }
        
        /* Responsive */
        @media (max-width: 992px) {
          .hero-portrait-wrap {
            min-height: 450px;
          }
          .hero-portrait-card {
            width: min(100%, 380px);
            height: 430px;
            padding: 16px;
          }
          .corner-accent {
            width: 35px;
            height: 35px;
          }
          .hero-portrait-card:hover .corner-accent {
            width: 45px;
            height: 45px;
          }
          .orb-1 { width: 160px; height: 160px; }
          .orb-2 { width: 200px; height: 200px; }
          .orb-3 { width: 130px; height: 130px; }
          .orb-4 { width: 100px; height: 100px; }
          .orb-5 { width: 70px; height: 70px; }
        }
        
        @media (max-width: 640px) {
          .hero-portrait-wrap {
            min-height: 360px;
            border-radius: 28px;
          }
          .hero-portrait-card {
            width: min(100%, 300px);
            height: 340px;
            border-radius: 26px;
            padding: 12px;
          }
          .hero-portrait-card {
            animation-duration: 6s;
          }
          .card-inner-lining {
            inset: 6px;
            border-radius: 20px;
          }
          .corner-accent {
            width: 28px;
            height: 28px;
            border-width: 2px;
          }
          .hero-portrait-card:hover .corner-accent {
            width: 38px;
            height: 38px;
          }
          .orb-1 { width: 120px; height: 120px; }
          .orb-2 { width: 150px; height: 150px; }
          .orb-3 { width: 100px; height: 100px; }
          .orb-4 { width: 80px; height: 80px; }
          .orb-5 { width: 60px; height: 60px; }
          .floating-badge {
            padding: 5px 12px;
            bottom: 12px;
            right: 12px;
          }
          .badge-text {
            font-size: 10px;
          }
        }
      `}</style>
    </div>
  );
};

export default ThreeDCanvas;