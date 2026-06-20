import { useState, useEffect } from 'react';

// --- IMPORTING ALL REAL ASSETS ---
import kpsImage from '../assets/kps.png'; 
import img1 from '../assets/imgg1.jpeg';
import img2 from '../assets/imgg2.jpeg';
import img3 from '../assets/imgg3.jpeg';
import img4 from '../assets/imgg4.jpeg';
import img5 from '../assets/imgg5.jpeg';
import img6 from '../assets/imgg6.jpeg';

export default function HomeHero() {
  // Replace placeholder URLs with the imported local image variables
  const trustImages = [
    img1,
    img2,
    img3,
    img4,
    img5,
    img6,
  ];

  const topQuotes = [
    "Communication is the bridge between confusion and clarity. 🌉",
    "Your attitude, not your aptitude, will determine your altitude. 🚀",
    "Empathy is seeing with the eyes of another. ❤️",
    "Teamwork makes the dream work. 🤝",
    "Listen with the intent to understand, not reply. 👂",
    "Emotional intelligence is the key to professional success. 🧠",
    "Adaptability is the simple secret of survival. 🌿",
    "Confidence comes from not fearing to be wrong. 💪",
    "Leadership is an action, not a position. 👑",
    "Good manners open doors the best education cannot. 🚪"
  ];

  const bottomQuotes = [
    "Soft skills will make or break your career. 📈",
    "The most important thing is hearing what isn't said. 🤫",
    "A genuine smile is your best personal asset. 😊",
    "Collaboration allows us to know more together. 💡",
    "Patience is how we behave while we're waiting. ⏳",
    "Conflict is inevitable, but combat is optional. 🕊️",
    "Your network is your net worth. 🌐",
    "Problem-solving is easier without ego. 🧩",
    "Time management is life management. ⏰",
    "Growth begins at the end of your comfort zone. 🌱"
  ];

  // --- 1. DYNAMIC QUOTE POPUP ENGINE ---
  const [quoteState, setQuoteState] = useState({ isTop: true, index: 0 });

  useEffect(() => {
    const quoteInterval = setInterval(() => {
      setQuoteState(prev => {
        if (prev.isTop) {
          return { isTop: false, index: prev.index };
        } else {
          return { isTop: true, index: (prev.index + 1) % topQuotes.length };
        }
      });
    }, 3500); 
    return () => clearInterval(quoteInterval);
  }, [topQuotes.length]);


  // --- 2. AUTOMATIC CAROUSEL ENGINE ---
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % trustImages.length);
    }, 3000); 
    return () => clearInterval(interval);
  }, [isHovered, trustImages.length]);

  const getRelativePosition = (index) => {
    let diff = index - activeIndex;
    if (diff > Math.floor(trustImages.length / 2)) diff -= trustImages.length;
    if (diff < -Math.floor(trustImages.length / 2)) diff += trustImages.length;
    return diff;
  };


  // --- 3. MOUSE PARALLAX TRACKING ENGINE ---
  const [mousePos, setMousePos] = useState({ x: -8, y: 0 }); 

  const handleMouseMove = (e) => {
    const xAxis = (e.clientX / window.innerWidth - 0.5) * 24; 
    const yAxis = (e.clientY / window.innerHeight - 0.5) * -24; 
    setMousePos({ x: xAxis, y: yAxis });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: -8, y: 0 });
  };

  return (
    <>
      <style>
        {`
          @keyframes cinematicTextUp {
            0% { opacity: 0; transform: translateY(20px); filter: blur(8px); }
            100% { opacity: 1; transform: translateY(0); filter: blur(0); }
          }

          /* --- STRICT SINGLE-LINE RULE --- */
          .single-line-text {
            white-space: nowrap !important;
            margin: 0;
            padding: 0;
            line-height: 1.4;
          }

          /* --- SPLIT LAYOUT CSS --- */
          .hero-split-layout {
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: 100%;
            max-width: 1400px; 
            margin: 0 auto;
            padding: 0 5%;
            gap: 40px; 
          }

          .hero-text-content {
            flex: 1; 
            text-align: center; 
            display: flex;
            flex-direction: column;
            align-items: center; 
            z-index: 10;
          }

          .hero-image-content {
            flex: 1.2; 
            display: flex;
            justify-content: flex-end; 
            align-items: center;
            animation: cinematicTextUp 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both;
            z-index: 5;
            perspective: 1200px; 
          }

          .hero-side-image {
            width: 100%;
            max-width: 680px; 
            border-radius: 24px;
            box-shadow: 0 25px 60px rgba(0,0,0,0.15);
            transition: transform 0.15s linear, box-shadow 0.3s ease;
          }

          .hero-side-image:hover {
            box-shadow: 0 35px 80px rgba(217, 119, 6, 0.25);
          }

          /* GLOWING HERO TITLE */
          .apple-hero-title {
            font-size: 3.2rem; 
            color: #111;
            font-weight: 800;
            letter-spacing: -0.03em; 
            text-shadow: 0 0 25px rgba(30, 58, 138, 0.3), 0 0 45px rgba(217, 119, 6, 0.2);
            animation: cinematicTextUp 1s cubic-bezier(0.16, 1, 0.3, 1) both;
            margin-bottom: 20px;
          }

          /* SUBTITLE CONTAINER */
          .apple-hero-subtitle {
            font-size: 1.15rem; 
            color: #555;
            letter-spacing: -0.01em;
            font-weight: 500;
            animation: cinematicTextUp 1s cubic-bezier(0.16, 1, 0.3, 1) 0.1s both;
            margin-bottom: 5px;
          }

          /* --- SIMPLE QUOTE ANIMATIONS --- */
          .quote-container {
            position: relative;
            height: 45px; 
            margin: 15px auto 0 auto; 
            width: 100%;
            max-width: 800px;
            display: flex;
            justify-content: center; 
            align-items: center;
            animation: cinematicTextUp 1s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both;
          }

          .animated-quote-text {
            position: absolute;
            text-align: center; 
            font-size: 1.25rem; 
            color: #d97706; 
            font-weight: 700;
            letter-spacing: -0.01em;
            animation: simpleQuotePopup 3.5s ease-in-out forwards; 
            white-space: nowrap; 
          }

          @keyframes simpleQuotePopup {
            0% { opacity: 0; transform: translateY(8px); }
            15% { opacity: 1; transform: translateY(0); }
            85% { opacity: 1; transform: translateY(0); }
            100% { opacity: 0; transform: translateY(-8px); }
          }

          /* BUTTONS */
          .apple-actions {
            display: flex;
            justify-content: center; 
            gap: 16px;
            margin-top: 25px; 
            animation: cinematicTextUp 1s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both;
          }

          .btn-navy {
            padding: 12px 26px;
            font-size: 0.95rem; 
            border-radius: 100px;
            background: #0f172a; 
            color: #fff;
            font-weight: 600;
            border: none;
            cursor: pointer;
            box-shadow: 0 8px 20px rgba(15, 23, 42, 0.2);
            transition: all 0.2s ease;
          }
          .btn-navy:hover { transform: translateY(-3px); box-shadow: 0 12px 25px rgba(15, 23, 42, 0.3); }

          .btn-orange {
            padding: 12px 26px;
            font-size: 0.95rem; 
            border-radius: 100px;
            background: #d97706; 
            color: #fff;
            font-weight: 600;
            border: none;
            cursor: pointer;
            box-shadow: 0 8px 20px rgba(217, 119, 6, 0.25);
            transition: all 0.2s ease;
          }
          .btn-orange:hover { transform: translateY(-3px); box-shadow: 0 12px 25px rgba(217, 119, 6, 0.35); }

          /* --- CAROUSEL & NEON EDGE EFFECT --- */
          .coverflow-container {
            position: relative;
            width: 100%;
            height: 400px; 
            margin-top: 60px;
            display: flex;
            justify-content: center;
            align-items: center;
            perspective: 1000px; 
            overflow-x: hidden;
            animation: cinematicTextUp 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.4s both;
          }

          .coverflow-item {
            position: absolute;
            width: 600px; 
            height: 350px;
            border-radius: 20px;
            overflow: hidden;
            cursor: pointer;
            transition: all 0.8s cubic-bezier(0.22, 1, 0.36, 1); 
            background: #fff;
            border: 1px solid rgba(0,0,0,0.04);
            box-shadow: 0 15px 35px rgba(0,0,0,0.08);
          }

          @keyframes neonEdgePulse {
            0% { 
              box-shadow: 0 0 15px rgba(217,119,6,0.6), 0 0 30px rgba(217,119,6,0.4), inset 0 0 10px rgba(217,119,6,0.2); 
              border: 2px solid rgba(217,119,6,0.8);
            }
            100% { 
              box-shadow: 0 0 25px rgba(217,119,6,0.9), 0 0 50px rgba(217,119,6,0.6), inset 0 0 20px rgba(217,119,6,0.4); 
              border: 2px solid rgba(217,119,6,1);
            }
          }

          .coverflow-item.active-neon {
            animation: neonEdgePulse 1.5s infinite alternate ease-in-out;
            z-index: 20 !important; 
          }

          /* RESPONSIVE SCALING */
          @media (max-width: 1024px) {
            .hero-split-layout { flex-direction: column; gap: 50px; }
            .hero-image-content { justify-content: center; }
          }
          
          @media (max-width: 768px) {
            .apple-hero-title { font-size: 2.2vw; } 
            .apple-hero-subtitle { font-size: 1.8vw; }
            .animated-quote-text { font-size: 2vw; }
            .coverflow-item { width: 320px; height: 200px; }
            .coverflow-container { height: 250px; margin-top: 40px; }
            .apple-actions { flex-direction: column; padding: 0 20px; }
            .quote-container { height: 60px; }
          }
        `}
      </style>

      <header 
        id="home" 
        className="hero-section" 
        style={{ paddingTop: '160px', paddingBottom: '0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        
        <div className="hero-split-layout">
          
          <div className="hero-text-content">
            
            {/* ENFORCED SINGLE LINE TITLES */}
            <div className="apple-hero-title">
              <div className="single-line-text"><span style={{ color: '#1e3a8a' }}>Exceptional</span> Soft Skills Training</div>
              <div className="single-line-text" style={{ color: '#d97706' }}>Available Online & Offline</div>
            </div>
            
            {/* ENFORCED SINGLE LINE SUBTITLES */}
            <div className="apple-hero-subtitle">
              <p className="single-line-text">Master the communication and behavioral skills required to succeed in top MNCs.</p>
              <p className="single-line-text">Join the premier institute trusted by thousands of working professionals worldwide.</p>
            </div>
            
            {/* ENFORCED SINGLE LINE QUOTE */}
            <div className="quote-container">
              <p key={`${quoteState.isTop ? 'top' : 'bottom'}-${quoteState.index}`} className="animated-quote-text single-line-text">
                {quoteState.isTop ? topQuotes[quoteState.index] : bottomQuotes[quoteState.index]}
              </p>
            </div>
            
            <div className="apple-actions">
              <a href="https://wa.me/919886629578" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                <button className="btn-navy">Enquire Now</button>
              </a>
              <a href="https://wa.me/919886629578" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                <button className="btn-orange">Download Brochure</button>
              </a>
              <a href="#success" style={{ textDecoration: 'none' }}>
                <button className="btn-navy">Success Stories</button>
              </a>
            </div>
          </div>

          <div className="hero-image-content">
            <img 
              src={kpsImage} 
              alt="Dr. K.P. Sharma - Soft Skills Training" 
              className="hero-side-image" 
              style={{ transform: `rotateX(${mousePos.y}deg) rotateY(${mousePos.x}deg) scale(1.02)` }}
              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800'; }}
            />
          </div>

        </div>

        <div 
          className="coverflow-container"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {trustImages.map((img, idx) => {
            const pos = getRelativePosition(idx);
            
            let translateX = 0;
            let scale = 1;
            let opacity = 1;
            let zIndex = 10;
            let isActiveNeon = false; 

            if (pos === 0) {
              translateX = '0%';
              scale = 1;
              opacity = 1;
              zIndex = 20;
              isActiveNeon = true; 
            } else if (pos === 1) {
              translateX = '65%';
              scale = 0.8;
              opacity = 0.7;
              zIndex = 10;
            } else if (pos === -1) {
              translateX = '-65%';
              scale = 0.8;
              opacity = 0.7;
              zIndex = 10;
            } else if (pos === 2) {
              translateX = '110%';
              scale = 0.6;
              opacity = 0.3;
              zIndex = 5;
            } else if (pos === -2) {
              translateX = '-110%';
              scale = 0.6;
              opacity = 0.3;
              zIndex = 5;
            } else {
              scale = 0.4;
              opacity = 0;
              zIndex = 1;
            }

            return (
              <div 
                key={idx} 
                className={`coverflow-item ${isActiveNeon ? 'active-neon' : ''}`}
                onClick={() => setActiveIndex(idx)}
                style={{
                  transform: `translateX(${translateX}) scale(${scale})`,
                  opacity: opacity,
                  zIndex: zIndex,
                }}
              >
                <img 
                  src={img} 
                  alt={`Training Gallery ${idx + 1}`} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
              </div>
            );
          })}
        </div>

      </header>
    </>
  );
}