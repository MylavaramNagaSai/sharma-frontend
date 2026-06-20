import React from 'react';
import { 
  FaUserTie, FaBuilding, FaUsers, FaHome, 
  FaLaptopCode, FaUserGraduate, FaChalkboardTeacher, FaStethoscope, 
  FaAward, FaExchangeAlt, FaRocket, FaCoffee 
} from 'react-icons/fa';

// ==========================================
// 🚀 ENTERPRISE ICON DATA
// ==========================================
const audiences = [
  { id: 1, title: 'Professional', desc: 'Scale the corporate ladder with executive presence.', icon: FaUserTie },
  { id: 2, title: 'Business Owner', desc: 'Lead your team with absolute clarity and vision.', icon: FaBuilding },
  { id: 3, title: 'Coach', desc: 'Amplify your impact and connect deeply with clients.', icon: FaUsers },
  { id: 4, title: 'Homemaker', desc: 'Master interpersonal dynamics and household leadership.', icon: FaHome },
  { id: 5, title: 'Freelancer', desc: 'Negotiate higher rates and win better clients.', icon: FaLaptopCode },
  { id: 6, title: 'Student', desc: 'Ace crucial interviews and dominate group projects.', icon: FaUserGraduate },
  { id: 7, title: 'Teacher', desc: 'Engage, command, and inspire your classroom.', icon: FaChalkboardTeacher },
  { id: 8, title: 'Doctor', desc: 'Enhance bedside manner and patient communication.', icon: FaStethoscope },
  { id: 9, title: 'Expert', desc: 'Deliver compelling, high-stakes presentations.', icon: FaAward },
  { id: 10, title: 'Career Changer', desc: 'Transition into a new industry with total confidence.', icon: FaExchangeAlt },
  { id: 11, title: 'Side Hustler', desc: 'Pitch ideas that convert into paying customers.', icon: FaRocket },
  { id: 12, title: 'Retired', desc: 'Build meaningful legacies and mentor the next generation.', icon: FaCoffee }
];

export default function HomeAudience() {
  return (
    <>
      <style>
        {`
          .audience-section {
            padding: 100px 5%;
            background: transparent;
            max-width: 1400px;
            margin: 0 auto;
            font-family: 'Inter', sans-serif;
            text-align: center;
          }

          .header-pill {
            display: inline-block;
            background: rgba(217, 119, 6, 0.08);
            border: 1px solid rgba(217, 119, 6, 0.2);
            color: #d97706;
            padding: 6px 16px;
            border-radius: 50px;
            font-size: 0.8rem;
            font-weight: 800;
            letter-spacing: 1.5px;
            margin-bottom: 20px;
            text-transform: uppercase;
          }

          .section-title {
            font-size: 3rem;
            font-weight: 900;
            color: #0f172a;
            line-height: 1.2;
            margin-bottom: 15px;
            letter-spacing: -0.03em;
          }

          .section-subtitle {
            font-size: 1.05rem;
            color: #64748b;
            max-width: 600px;
            margin: 0 auto 60px auto;
            line-height: 1.6;
          }

          .hero-highlight {
            background: linear-gradient(135deg, #d97706 0%, #fbbf24 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }

          /* --- THE FIXED GRID --- */
          .fixed-grid {
            display: grid;
            grid-template-columns: repeat(6, 1fr);
            gap: 20px;
            /* Optional: Add a gentle float to the entire grid */
            animation: floatGrid 8s ease-in-out infinite; 
          }

          @keyframes floatGrid {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-5px); }
            100% { transform: translateY(0px); }
          }

          /* This slot locks the space so the grid NEVER shifts */
          .grid-slot {
            position: relative;
            width: 100%;
            height: 150px; 
          }

          /* --- BASE TILE (DEFAULT STATE) --- */
          .base-tile {
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(255, 255, 255, 0.9);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 1);
            border-radius: 20px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            box-shadow: 0 4px 10px rgba(0,0,0,0.03);
            transition: opacity 0.3s ease;
            z-index: 1;
            padding: 10px;
          }

          /* --- HOVER POPUP TILE --- */
          .popup-tile {
            position: absolute;
            top: 0; left: 0; right: 0;
            min-height: 100%; /* Allows it to grow downward */
            background: #ffffff;
            border-radius: 20px;
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            padding: 25px 20px;
            
            /* Hidden by default */
            opacity: 0;
            pointer-events: none;
            z-index: 10;
            
            /* Premium Box Shadow for the floating effect */
            box-shadow: 0 25px 50px -12px rgba(217, 119, 6, 0.25);
            border: 1px solid rgba(217, 119, 6, 0.2);
            transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          }

          /* --- THE HOVER TRIGGER --- */
          .grid-slot:hover .popup-tile {
            opacity: 1;
            transform: scale(1.15) translateY(-10px); /* Pops up and scales */
            pointer-events: auto;
          }

          .grid-slot:hover .base-tile {
            opacity: 0; /* Hides the base tile beneath it */
          }

          /* --- SHARED ELEMENTS --- */
          .icon-box {
            width: 50px;
            height: 50px;
            background: rgba(217, 119, 6, 0.1);
            color: #d97706;
            border-radius: 14px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.4rem;
            margin-bottom: 12px;
            transition: all 0.3s;
          }

          .popup-tile .icon-box {
            background: linear-gradient(135deg, #d97706 0%, #fbbf24 100%);
            color: white;
            box-shadow: 0 8px 16px rgba(217, 119, 6, 0.3);
            transform: scale(1.1);
          }

          .tile-title {
            font-size: 1rem;
            font-weight: 800;
            color: #0f172a;
            margin: 0;
            letter-spacing: -0.02em;
          }

          .popup-tile .tile-title {
            font-size: 1.1rem;
            margin-bottom: 8px;
          }

          .tile-desc {
            font-size: 0.85rem;
            color: #64748b;
            line-height: 1.5;
            margin: 0;
          }

          /* Responsive Breakpoints */
          @media (max-width: 1200px) {
            .fixed-grid { grid-template-columns: repeat(4, 1fr); }
            .section-title { font-size: 2.6rem; }
          }

          @media (max-width: 900px) {
            .fixed-grid { grid-template-columns: repeat(3, 1fr); }
            .grid-slot { height: 140px; }
          }

          @media (max-width: 600px) {
            .fixed-grid { grid-template-columns: repeat(2, 1fr); gap: 15px; }
            .section-title { font-size: 2.2rem; }
            .grid-slot { height: 130px; }
            .icon-box { width: 45px; height: 45px; font-size: 1.2rem; }
            .tile-title { font-size: 0.95rem; }
          }
        `}
      </style>

      <div className="audience-section">
        <div className="header-pill">WHO IS THIS FOR?</div>
        <h2 className="section-title">Unlock Your Potential, <br />No Matter Your <span className="hero-highlight">Path.</span></h2>
        <p className="section-subtitle">
          Soft skills are the universal language of success. Whether you are commanding a boardroom, 
          managing a classroom, or scaling a side hustle, masterful communication is your ultimate leverage.
        </p>

        <div className="fixed-grid">
          {audiences.map((person) => (
            <div key={person.id} className="grid-slot">
              
              {/* Default Tile (No description) */}
              <div className="base-tile">
                <div className="icon-box"><person.icon /></div>
                <h4 className="tile-title">{person.title}</h4>
              </div>

              {/* Hover Popup Tile (Includes description) */}
              <div className="popup-tile">
                <div className="icon-box"><person.icon /></div>
                <h4 className="tile-title">{person.title}</h4>
                <p className="tile-desc">{person.desc}</p>
              </div>

            </div>
          ))}
        </div>
      </div>
    </>
  );
}