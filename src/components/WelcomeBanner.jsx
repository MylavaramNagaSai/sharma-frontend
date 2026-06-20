import React from 'react';
import { FaStar, FaAward, FaBullhorn } from 'react-icons/fa';

export default function WelcomeBanner() {
  return (
    <>
      <style>
        {`
          /* 1. THE INVISIBLE PLACEHOLDER */
          .banner-placeholder {
            margin-top: 135px; 
            width: 100%;
            height: 46px;
          }

          /* 2. THE FLOATING PILL BANNER */
          .welcome-banner-wrapper {
            position: fixed; 
            top: 135px; 
            z-index: 99; 
            
            /* --- THE ABSOLUTE PERFECT MATCH WITH YOUR NAVBAR --- */
            /* We are copying the exact same logic from your Navbar.jsx */
            left: 3%; 
            width: 94%; 
            /* Notice there is NO max-width here now, just like your Navbar! */
            
            height: 46px; 
            border-radius: 50px; 
            box-sizing: border-box;

            /* Premium Glass Styling */
            background: rgba(255, 255, 255, 0.6); 
            backdrop-filter: blur(16px);
            -webkit-backdrop-filter: blur(16px);
            border: 1px solid rgba(255, 255, 255, 0.8);
            
            color: #334155; 
            overflow: hidden;
            display: flex;
            align-items: center;
            box-shadow: 0 8px 25px -5px rgba(0, 0, 0, 0.08); 
          }

          .welcome-track {
            display: flex;
            align-items: center;
            height: 100%;
            white-space: nowrap;
            animation: marqueeScroll 35s linear infinite; 
          }

          .welcome-banner-wrapper:hover .welcome-track {
            animation-play-state: paused;
          }

          @keyframes marqueeScroll {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }

          .welcome-item {
            display: inline-flex;
            align-items: center;
            height: 100%;
            gap: 12px;
            font-size: 0.9rem; 
            font-weight: 600;
            padding: 0 30px;
            letter-spacing: 0.3px;
          }

          .welcome-highlight {
            color: #d97706; 
            font-weight: 800;
          }
          
          .welcome-separator {
            width: 4px;
            height: 4px;
            border-radius: 50%;
            background: rgba(217, 119, 6, 0.4);
            margin: 0 10px;
          }
        `}
      </style>

      {/* The invisible box that prevents layout jumping */}
      <div className="banner-placeholder"></div>

      {/* The actual scrolling glass pill */}
      <div className="welcome-banner-wrapper">
        <div className="welcome-track">
          {[1, 2].map((_, i) => (
            <React.Fragment key={i}>
              <div className="welcome-item">
                <FaAward className="welcome-highlight" />
                <span>Welcome to <span className="welcome-highlight">Sharma Soft Skills</span> — Empowering your career journey</span>
              </div>
              <div className="welcome-separator"></div>
              
              <div className="welcome-item">
                <FaBullhorn className="welcome-highlight" />
                <span>Admissions are currently <span className="welcome-highlight">OPEN</span> for the upcoming Offline & Online batches</span>
              </div>
              <div className="welcome-separator"></div>
              
              <div className="welcome-item">
                <FaStar className="welcome-highlight" />
                <span>Master communication, leadership, and interview skills to succeed in top MNCs</span>
              </div>
              <div className="welcome-separator"></div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </>
  );
}