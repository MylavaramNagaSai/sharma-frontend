import React, { useState, useEffect, useRef } from 'react';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';

// Safely generate an avatar, falling back to 'Student' if name is missing
const getInitialAvatar = (name) => {
  const safeName = name || 'Student';
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(safeName)}&background=d97706&color=fff&font-size=0.4&bold=true`;
};

export default function HomeTestimonials({ testimonials = [] }) {
  // 1. STATE HOOKS
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [activeTextIndex, setActiveTextIndex] = useState(0);
  const videoRef = useRef(null);

  // 2. BULLETPROOF DATA PROCESSING
  // Ensures the app never crashes even if undefined data is passed
  const safeTestimonials = Array.isArray(testimonials) ? testimonials : [];
  const videos = safeTestimonials.filter(t => t && t.videoUrl);
  const images = safeTestimonials.filter(t => t && !t.videoUrl && t.imageUrl);
  const texts = safeTestimonials.filter(t => t && !t.videoUrl && !t.imageUrl);

  // Safely grab the current video, fallback to index 0 if Hot-Reload breaks the index
  const currentVideo = videos[activeVideoIndex] || videos[0];

  // 3. SAFE EFFECTS & HANDLERS
  const handleVideoEnd = () => {
    if (videos.length > 0) {
      setActiveVideoIndex((prev) => (prev + 1) % videos.length);
    }
  };

  // Prevent Out-Of-Bounds Crash during development hot-reloads
  useEffect(() => {
    if (videos.length > 0 && activeVideoIndex >= videos.length) {
      setActiveVideoIndex(0);
    }
  }, [videos.length, activeVideoIndex]);

  useEffect(() => {
    if (videoRef.current && currentVideo) {
      videoRef.current.play().catch(e => console.log("Browser prevented autoplay", e));
    }
  }, [activeVideoIndex, currentVideo]);

  useEffect(() => {
    if (texts.length === 0) return;
    const interval = setInterval(() => {
      setActiveTextIndex((prev) => (prev + 1) % texts.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [texts.length]);

  // 4. SAFE EARLY RETURN
  if (safeTestimonials.length === 0) return null;

  return (
    <>
      <style>
        {`
          .t-section {
            padding: 100px 5%;
            background: transparent;
            max-width: 1500px;
            margin: 0 auto;
            font-family: 'Inter', sans-serif;
          }

          .t-header-pill {
            display: inline-block;
            background: rgba(217, 119, 6, 0.08);
            border: 1px solid rgba(217, 119, 6, 0.2);
            color: #d97706;
            padding: 8px 20px;
            border-radius: 50px;
            font-size: 0.85rem;
            font-weight: 700;
            letter-spacing: 1.5px;
            margin-bottom: 24px;
            text-transform: uppercase;
            text-align: center;
          }

          .t-title {
            font-size: 3.5rem;
            font-weight: 900;
            color: #0f172a;
            line-height: 1.1;
            margin-bottom: 60px;
            letter-spacing: -0.04em;
            text-align: center;
          }
          
          .t-title-light { color: #64748b; }

          /* --- THE 3-COLUMN BENTO GRID --- */
          .t-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 30px;
            height: 600px; /* Fixed height locks the UI for premium feel */
          }

          /* Shared Column Styles */
          .t-col {
            background: rgba(255, 255, 255, 0.5);
            backdrop-filter: blur(24px);
            -webkit-backdrop-filter: blur(24px);
            border: 1px solid rgba(255, 255, 255, 0.8);
            border-radius: 32px;
            overflow: hidden;
            position: relative;
            box-shadow: 0 20px 40px -10px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255, 255, 255, 1);
            display: flex;
            flex-direction: column;
          }

          .t-col-header {
            position: absolute;
            top: 20px;
            left: 20px;
            background: rgba(15, 23, 42, 0.8);
            backdrop-filter: blur(10px);
            color: white;
            padding: 6px 14px;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: 600;
            z-index: 10;
            letter-spacing: 0.5px;
            text-transform: uppercase;
          }

          /* --- 1. VIDEO COLUMN --- */
          .t-video-wrapper {
            width: 100%;
            height: 100%;
            background: #000;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .t-video-element {
            width: 100%;
            height: 100%;
            object-fit: cover;
            animation: fadeIn 0.5s ease-in;
          }

          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }

          /* --- 2. IMAGE SCROLL COLUMN --- */
          .t-scroll-wrapper {
            width: 100%;
            height: 100%;
            overflow: hidden;
            background: #f8fafc;
            position: relative;
          }
          
          .t-scroll-track {
            display: flex;
            flex-direction: column;
            gap: 20px;
            padding: 20px;
            animation: scrollVertical 20s linear infinite;
          }
          
          .t-scroll-wrapper:hover .t-scroll-track {
            animation-play-state: paused; /* Pauses when user looks */
          }

          @keyframes scrollVertical {
            0% { transform: translateY(0); }
            100% { transform: translateY(-50%); }
          }

          .t-scroll-img {
            width: 100%;
            border-radius: 20px;
            box-shadow: 0 10px 20px rgba(0,0,0,0.05);
            object-fit: cover;
          }

          /* Fade out edges for scrolling images */
          .t-scroll-wrapper::before, .t-scroll-wrapper::after {
            content: '';
            position: absolute;
            left: 0; right: 0;
            height: 60px;
            z-index: 2;
            pointer-events: none;
          }
          .t-scroll-wrapper::before {
            top: 0;
            background: linear-gradient(to bottom, #f8fafc, transparent);
          }
          .t-scroll-wrapper::after {
            bottom: 0;
            background: linear-gradient(to top, #f8fafc, transparent);
          }

          /* --- 3. TEXT STACKING COLUMN --- */
          .t-stack-wrapper {
            width: 100%;
            height: 100%;
            position: relative;
            padding: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            perspective: 1000px;
          }

          .t-stack-card {
            position: absolute;
            width: calc(100% - 60px);
            background: #ffffff;
            border-radius: 24px;
            padding: 35px 25px;
            box-shadow: 0 25px 50px -12px rgba(0,0,0,0.1);
            border: 1px solid rgba(241, 245, 249, 1);
            transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
            opacity: 0;
            transform: translateY(40px) scale(0.9) rotateX(-10deg);
            pointer-events: none;
          }

          /* The Active Card */
          .t-stack-card.active {
            opacity: 1;
            transform: translateY(0) scale(1) rotateX(0deg);
            z-index: 3;
            pointer-events: auto;
          }

          /* The Card Right Behind It */
          .t-stack-card.next {
            opacity: 0.6;
            transform: translateY(30px) scale(0.95);
            z-index: 2;
          }

          /* The Card Fading Out at the top */
          .t-stack-card.prev {
            opacity: 0;
            transform: translateY(-40px) scale(1.05);
            z-index: 4;
          }

          .t-quote-icon {
            color: #fbbf24;
            font-size: 2rem;
            margin-bottom: 15px;
          }

          .t-text {
            font-size: 1.05rem;
            color: #334155;
            line-height: 1.6;
            font-weight: 500;
            margin-bottom: 25px;
          }

          .t-footer {
            display: flex;
            align-items: center;
            gap: 15px;
            border-top: 1px solid #f1f5f9;
            padding-top: 20px;
          }

          .t-avatar {
            width: 45px;
            height: 45px;
            border-radius: 50%;
            object-fit: cover;
          }

          .t-name { font-weight: 800; color: #0f172a; margin: 0 0 4px 0; font-size: 1rem; }
          .t-role { font-size: 0.8rem; color: #64748b; font-weight: 600; margin: 0; text-transform: uppercase;}
          .t-stars { display: flex; gap: 2px; color: #f59e0b; font-size: 0.8rem; margin-top: 5px;}

          /* Responsive Breakpoints */
          @media (max-width: 1200px) {
            .t-grid { grid-template-columns: repeat(2, 1fr); height: auto; }
            .t-col:nth-child(3) { grid-column: span 2; height: 400px; } /* Stack spans bottom row */
          }
          @media (max-width: 768px) {
            .t-title { font-size: 2.8rem; }
            .t-grid { grid-template-columns: 1fr; }
            .t-col { height: 450px; }
            .t-col:nth-child(3) { grid-column: span 1; }
          }
        `}
      </style>

      <div className="t-section">
        <div style={{ textAlign: 'center' }}>
          <div className="t-header-pill">STUDENT SUCCESS STORIES</div>
          <h2 className="t-title">
            Real Feedback.<br/>
            <span className="t-title-light">Real Success.</span>
          </h2>
        </div>

        <div className="t-grid">
          
          {/* COLUMN 1: AUTOPLAYING VIDEOS */}
          <div className="t-col">
            <div className="t-col-header">Live Impact</div>
            {videos.length > 0 && currentVideo && (
              <div className="t-video-wrapper">
                <video 
                  ref={videoRef}
                  className="t-video-element" 
                  src={currentVideo.videoUrl} 
                  autoPlay 
                  muted 
                  controls
                  playsInline
                  onEnded={handleVideoEnd}
                />
              </div>
            )}
          </div>

          {/* COLUMN 2: AUTO-SCROLLING IMAGES */}
          <div className="t-col">
            <div className="t-col-header">Visual Proof</div>
            {images.length > 0 && (
              <div className="t-scroll-wrapper">
                <div className="t-scroll-track">
                  {[...images, ...images].map((img, index) => (
                    <img key={index} src={img.imageUrl} alt="Success Flyer" className="t-scroll-img" loading="lazy" />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* COLUMN 3: STACKING TEXT CARDS */}
          <div className="t-col">
            <div className="t-col-header">Words of Success</div>
            {texts.length > 0 && (
              <div className="t-stack-wrapper">
                {texts.map((testi, index) => {
                  let statusClass = '';
                  if (index === activeTextIndex) statusClass = 'active';
                  else if (index === (activeTextIndex + 1) % texts.length) statusClass = 'next';
                  else if (index === (activeTextIndex - 1 + texts.length) % texts.length) statusClass = 'prev';

                  return (
                    <div key={testi.id || index} className={`t-stack-card ${statusClass}`}>
                      <FaQuoteLeft className="t-quote-icon" />
                      <p className="t-text">"{testi.quote}"</p>
                      
                      <div className="t-footer">
                        <img src={getInitialAvatar(testi.name)} alt={testi.name || 'User'} className="t-avatar" />
                        <div>
                          <h4 className="t-name">{testi.name}</h4>
                          <p className="t-role">{testi.role}</p>
                          <div className="t-stars">
                            {[...Array(testi.stars || 5)].map((_, i) => <FaStar key={i} />)}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>
      </div>
    </>
  );
}