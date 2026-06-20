import { RevealContainer, RevealItem } from './MotionReveal';
import { FaCheckCircle, FaAngleRight } from 'react-icons/fa';

export default function HomeMethodology() {
  const trackData = [
    {
      step: "01",
      title: "Competency Foundation",
      description: "We establish a strong emotional intelligence baseline. Through rigorous assessments and active listening exercises, we build the core confidence required for executive presence.",
      bullets: ["EQ & Personality Mapping", "Active Listening Drills", "Baseline Confidence Building"],
      badgeClass: "badge-navy",
      watermarkClass: "watermark-navy",
      delay: 100
    },
    {
      step: "02",
      title: "Interpersonal Dynamics",
      description: "Master the art of high-stakes workplace communication. We focus heavily on practical application, conflict resolution, and collaborative negotiation techniques.",
      bullets: ["High-Stakes Roleplay", "Business Writing Mastery", "Conflict De-escalation"],
      badgeClass: "badge-orange",
      watermarkClass: "watermark-orange",
      delay: 200
    },
    {
      step: "03",
      title: "Corporate Leadership",
      description: "Refine your strategic presentation skills to command attention. Learn how to navigate complex corporate hierarchies and lead high-impact executive meetings.",
      bullets: ["Executive Communication", "Strategic Meeting Control", "Persuasive Public Speaking"],
      badgeClass: "badge-navy",
      watermarkClass: "watermark-navy",
      delay: 300
    },
    {
      step: "04",
      title: "Hiring Success",
      description: "The final phase involves aggressive, personalized interview training designed specifically to secure your placement in top-tier MNCs and global enterprises.",
      bullets: ["MNC Interview Tactics", "Salary Negotiation Strategies", "Mock Panel Interviews"],
      badgeClass: "badge-orange",
      watermarkClass: "watermark-orange",
      delay: 400
    }
  ];

  return (
    <>
      <style>
        {`
          .methodology-section {
            padding: 100px 5% 120px 5%;
            position: relative;
            z-index: 5;
            background: transparent;
            overflow: hidden;
          }

          /* --- PREMIUM LIGHTING MESH --- */
          .methodology-section::before {
            content: '';
            position: absolute;
            top: 20%;
            left: -10%;
            width: 700px;
            height: 700px;
            background: radial-gradient(circle, rgba(217, 119, 6, 0.05) 0%, transparent 60%);
            filter: blur(80px);
            z-index: -1;
            pointer-events: none;
          }

          /* --- HEADER --- */
          .methodology-header {
            text-align: center;
            margin-bottom: 70px;
            display: flex;
            flex-direction: column;
            align-items: center;
          }

          .methodology-pill {
            display: inline-flex;
            align-items: center;
            background: rgba(255, 255, 255, 0.6);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            color: #1e3a8a;
            font-size: 0.75rem;
            font-weight: 800;
            letter-spacing: 2px;
            text-transform: uppercase;
            padding: 8px 24px;
            border-radius: 100px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.03), inset 0 1px 1px rgba(255,255,255,0.8);
            margin-bottom: 20px;
            border: 1px solid rgba(255,255,255,0.5);
          }

          .methodology-title {
            font-size: 3.2rem;
            font-weight: 800;
            color: #0f172a;
            line-height: 1.1;
            letter-spacing: -0.03em;
            margin: 0;
          }

          .text-gradient-orange {
            background: linear-gradient(135deg, #d97706 0%, #fbbf24 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            display: inline-block;
          }

          /* --- ENGINEERED 4-COLUMN GRID --- */
          .track-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 25px;
            max-width: 1350px; 
            margin: 0 auto;
          }

          .track-grid > div {
            width: 100%;
            display: flex;
          }

          /* --- THE UNIFORM PERSPECTIVE CONTAINER --- */
          .track-card-container {
            position: relative;
            width: 100%;
            z-index: 1;
            perspective: 1500px; 
            height: 380px; 
            cursor: pointer;
            transition: z-index 0s ease 0.6s; 
          }

          .track-card-container:hover {
            z-index: 50;
            transition: z-index 0s ease 0s;
          }

          /* --- THE SHARD-BLAST ENGINE --- */
          .flip-card-inner {
            position: relative;
            width: 100%;
            height: 100%;
            transition: transform 0.6s cubic-bezier(0.23, 1, 0.32, 1), box-shadow 0.6s ease;
            transform-style: preserve-3d;
            box-shadow: 0 15px 35px rgba(0,0,0,0.04);
            border-radius: 28px;
          }

          /* Radially positioned shards (invisible pseudo-elements) */
          .flip-card-inner::before, .flip-card-inner::after,
          .flip-shard-3, .flip-shard-4 {
            content: '';
            position: absolute;
            top: 50%; left: 50%;
            width: 80px; height: 80px;
            background: rgba(255, 255, 255, 0.9);
            border: 1px solid rgba(255,255,255,1);
            border-radius: 12px;
            filter: blur(8px);
            opacity: 0;
            transform-origin: center center;
            z-index: 0;
            pointer-events: none;
          }

          .flip-card-inner::before { transform: translate(-50%, -50%) rotate(45deg); }
          .flip-card-inner::after { transform: translate(-50%, -50%) rotate(-45deg); }
          .flip-shard-3 { transform: translate(-50%, -50%) rotate(135deg); }
          .flip-shard-4 { transform: translate(-50%, -50%) rotate(-135deg); }

          /* THE BLAST SEQUENCE */
          .track-card-container:hover .flip-card-inner {
            transform: rotateY(180deg) scale(1.05); 
            box-shadow: 0 30px 70px rgba(15, 23, 42, 0.15); 
          }

          /* Instantly hide the front text layer and watermark on blast */
          .track-card-container:hover .front-content-layer,
          .track-card-container:hover .watermark-number {
            opacity: 0;
            transition: opacity 0.1s ease 0s; 
          }

          /* Triggering Explode Animations */
          .track-card-container:hover .flip-card-inner::before { animation: shardExplode1 0.4s ease-out 0.05s both; }
          .track-card-container:hover .flip-card-inner::after { animation: shardExplode2 0.4s ease-out 0.05s both; }
          .track-card-container:hover .flip-shard-3 { animation: shardExplode3 0.4s ease-out 0.05s both; }
          .track-card-container:hover .flip-shard-4 { animation: shardExplode4 0.4s ease-out 0.05s both; }

          @keyframes shardExplode1 { 0% { opacity: 0; transform: translate(-50%, -50%) scale(0); } 30% { opacity: 1; } 100% { opacity: 0; transform: translate(-150%, -150%) scale(1.5) rotate(120deg); filter: blur(0px); } }
          @keyframes shardExplode2 { 0% { opacity: 0; transform: translate(-50%, -50%) scale(0); } 30% { opacity: 1; } 100% { opacity: 0; transform: translate(50%, -150%) scale(1.5) rotate(-120deg); filter: blur(0px); } }
          @keyframes shardExplode3 { 0% { opacity: 0; transform: translate(-50%, -50%) scale(0); } 30% { opacity: 1; } 100% { opacity: 0; transform: translate(-150%, 50%) scale(1.5) rotate(240deg); filter: blur(0px); } }
          @keyframes shardExplode4 { 0% { opacity: 0; transform: translate(-50%, -50%) scale(0); } 30% { opacity: 1; } 100% { opacity: 0; transform: translate(50%, 50%) scale(1.5) rotate(-240deg); filter: blur(0px); } }

          /* --- CARD FACES (FRONT & BACK) --- */
          .flip-card-front, .flip-card-back {
            position: absolute;
            width: 100%;
            height: 100%;
            -webkit-backface-visibility: hidden; 
            backface-visibility: hidden; 
            border-radius: 28px;
            overflow: hidden;
          }

          /* THE FRONT (Editorial, Left-Aligned, Text-Rich) */
          .flip-card-front {
            background: linear-gradient(145deg, rgba(255,255,255,1) 0%, rgba(248,250,252,0.9) 100%);
            border: 1px solid rgba(255, 255, 255, 0.9);
            padding: 40px 30px;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            justify-content: flex-start;
          }

          /* --- PERFECTED KINETIC WATERMARKS --- */
          .watermark-number {
            position: absolute;
            bottom: -15px; /* Precision anchoring */
            right: 0px;    /* Precision anchoring */
            font-size: 10rem; /* Scaled down slightly for a perfect fit */
            font-weight: 900;
            line-height: 0.85;
            z-index: 0;
            transition: opacity 0.5s ease 0.1s; 
            pointer-events: none;
            user-select: none;
            -webkit-text-stroke: 1px rgba(0,0,0,0.02); /* Sharp machined edge */
          }

          /* Contextual Colors for High Visibility */
          .watermark-navy {
            background: linear-gradient(135deg, rgba(30, 58, 138, 0.15) 0%, rgba(30, 58, 138, 0.02) 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }

          .watermark-orange {
            background: linear-gradient(135deg, rgba(217, 119, 6, 0.15) 0%, rgba(217, 119, 6, 0.02) 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }

          .flip-card-front::after {
            content: '';
            position: absolute;
            top: 0; left: -150%;
            width: 100%; height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent);
            transform: skewX(-20deg);
            transition: left 0.7s ease;
          }
          .track-card-container:hover .flip-card-front::after {
            left: 150%;
          }

          /* THE BACK (Consistent Premium Light Reveal) */
          .flip-card-back {
            background: linear-gradient(145deg, #ffffff 0%, #f8fafc 100%);
            color: #0f172a;
            transform: rotateY(180deg); 
            padding: 40px 30px;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            justify-content: center;
            border: 1px solid rgba(255,255,255,0.9);
            box-shadow: inset 0 0 20px rgba(0,0,0,0.02); 
          }

          /* --- FRONT TYPOGRAPHY & ELEMENTS --- */
          .front-content-layer {
            position: relative;
            z-index: 1; 
            display: flex;
            flex-direction: column;
            width: 100%;
            height: 100%;
            transition: opacity 0.5s ease 0.1s; 
          }

          .front-header-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: 100%;
            margin-bottom: 25px;
          }

          .front-icon-wrapper {
            width: 48px; 
            height: 48px;
            border-radius: 14px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.1rem; 
            font-weight: 800;
            box-shadow: 0 8px 16px rgba(0,0,0,0.08);
          }

          .badge-navy { background: linear-gradient(135deg, #1e3a8a, #3b82f6); color: #ffffff; }
          .badge-orange { background: linear-gradient(135deg, #d97706, #fbbf24); color: #ffffff; }

          .hover-indicator {
            color: #94a3b8;
            font-size: 0.8rem;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 1px;
            display: flex;
            align-items: center;
            gap: 5px;
          }

          .track-card-title {
            font-size: 1.4rem;
            color: #0f172a;
            font-weight: 800;
            letter-spacing: -0.02em;
            margin: 0 0 15px 0;
            line-height: 1.2;
          }

          .title-divider {
            width: 40px;
            height: 3px;
            background: #d97706; 
            margin-bottom: 20px;
            border-radius: 2px;
          }

          .track-card-desc {
            font-size: 0.95rem;
            color: #475569;
            line-height: 1.6;
            margin: 0;
          }

          /* --- BACK VIEW ELEMENTS (Staggered Light Theme Checklist) --- */
          .back-title {
            font-size: 1.1rem;
            color: #1e3a8a; 
            text-transform: uppercase;
            letter-spacing: 1px;
            margin: 0 0 25px 0;
            font-weight: 800;
          }

          .bullet-list {
            list-style: none;
            padding: 0;
            margin: 0;
            display: flex;
            flex-direction: column;
            gap: 15px;
            width: 100%;
          }

          .bullet-item {
            display: flex;
            align-items: flex-start;
            gap: 12px;
            font-size: 0.95rem;
            color: #475569; 
            line-height: 1.4;
            font-weight: 600;
            opacity: 0; 
          }

          .bullet-icon {
            color: #d97706; 
            font-size: 1.1rem;
            margin-top: 2px;
            flex-shrink: 0;
          }

          .track-card-container:hover .bullet-item {
            animation: slideInRight 0.5s ease-out forwards;
          }
          
          .track-card-container:hover .bullet-item:nth-child(1) { animation-delay: 0.2s; }
          .track-card-container:hover .bullet-item:nth-child(2) { animation-delay: 0.3s; }
          .track-card-container:hover .bullet-item:nth-child(3) { animation-delay: 0.4s; }

          @keyframes slideInRight {
            0% { opacity: 0; transform: translateX(-20px); }
            100% { opacity: 1; transform: translateX(0); }
          }

          /* --- MOBILE GRACEFUL DEGRADATION --- */
          @media (max-width: 1200px) {
            .track-grid { grid-template-columns: repeat(2, 1fr); gap: 25px; }
          }
          @media (max-width: 768px) {
            .methodology-title { font-size: 2.8rem; }
            .track-grid { grid-template-columns: 1fr; gap: 20px; }
            .track-card-container { height: 350px; }
            .watermark-number { font-size: 8rem; bottom: -10px; right: 5px; } 
          }
        `}
      </style>

      <section id="programs" className="methodology-section">
        
        <div className="methodology-header">
          <RevealContainer>
            <RevealItem>
              <div className="methodology-pill">Methodology Phase-System</div>
            </RevealItem>
            <RevealItem delayMs={100}>
              <h2 className="methodology-title">
                Your Corporate <br/>
                <span className="text-gradient-orange">Readiness Track</span>
              </h2>
            </RevealItem>
          </RevealContainer>
        </div>

        <RevealContainer className="track-grid">
          {trackData.map((item, index) => (
            <RevealItem key={index} delayMs={item.delay}>
              
              <div className="track-card-container">
                <div className="flip-card-inner">
                  
                  <div className="flip-shard-3"></div>
                  <div className="flip-shard-4"></div>
                  
                  <div className="flip-card-front">
                    {/* The Perfected Kinetic Watermark placed at Z-Index 0 */}
                    <div className={`watermark-number ${item.watermarkClass}`}>{item.step}</div>
                    
                    {/* Content Layer floating at Z-index 1 */}
                    <div className="front-content-layer">
                      
                      <div className="front-header-row">
                        <div className={`front-icon-wrapper ${item.badgeClass}`}>
                          {item.step}
                        </div>
                        <div className="hover-indicator">Details <FaAngleRight /></div>
                      </div>

                      <h4 className="track-card-title">{item.title}</h4>
                      <div className="title-divider"></div>
                      <p className="track-card-desc">{item.description}</p>
                      
                    </div>
                  </div>

                  <div className="flip-card-back">
                    <h5 className="back-title">Phase Includes:</h5>
                    <ul className="bullet-list">
                      {item.bullets.map((bullet, i) => (
                        <li className="bullet-item" key={i}>
                          <FaCheckCircle className="bullet-icon" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              </div>

            </RevealItem>
          ))}
        </RevealContainer>

      </section>
    </>
  );
}