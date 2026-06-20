import { RevealContainer, RevealItem } from './MotionReveal';
import { 
  FaBrain, 
  FaShieldAlt, 
  FaUsers, 
  FaCheckCircle,
  FaArrowRight
} from 'react-icons/fa';

export default function HomeModernSkills() {
  const mncReasons = [
    {
      icon: <FaBrain />,
      title: "Emotional Intelligence",
      text: "EQ is no longer optional; it is now the definitive prerequisite for stepping into leadership roles.",
      colorClass: "glow-navy",
      spanClass: "bento-wide" 
    },
    {
      icon: <FaShieldAlt />,
      title: "Resilience",
      text: "Crucial for surviving and thriving in rapid corporate shifts.",
      colorClass: "glow-orange",
      spanClass: "bento-square" 
    },
    {
      icon: <FaUsers />,
      title: "Collaboration",
      text: "85% of workplace success comes from inter-team synergy.",
      colorClass: "glow-orange",
      spanClass: "bento-square" 
    },
    {
      icon: <FaCheckCircle />,
      title: "The Unbridgeable Gap",
      text: "Technical gaps can be bridged with rapid training; foundational soft skills gaps often cannot.",
      colorClass: "glow-navy",
      spanClass: "bento-wide" 
    }
  ];

  return (
    <>
      <style>
        {`
          .modern-skills-section {
            padding: 140px 5%;
            position: relative;
            z-index: 5;
            background: transparent;
            overflow: hidden;
          }

          /* --- ULTRA-PREMIUM ANIMATED MESH BACKGROUND --- */
          .mesh-bg-1, .mesh-bg-2 {
            position: absolute;
            border-radius: 50%;
            filter: blur(80px);
            z-index: -1;
            opacity: 0.4;
            animation: floatMesh 15s infinite alternate ease-in-out;
            pointer-events: none;
          }

          .mesh-bg-1 {
            top: 10%; right: -5%;
            width: 600px; height: 600px;
            background: radial-gradient(circle, rgba(30, 58, 138, 0.08), transparent 70%);
          }

          .mesh-bg-2 {
            bottom: -10%; right: 20%;
            width: 500px; height: 500px;
            background: radial-gradient(circle, rgba(217, 119, 6, 0.06), transparent 70%);
            animation-delay: -5s;
          }

          @keyframes floatMesh {
            0% { transform: translate(0, 0) scale(1); }
            50% { transform: translate(-30px, 40px) scale(1.1); }
            100% { transform: translate(20px, -20px) scale(0.9); }
          }

          .modern-split-layout {
            display: flex;
            align-items: center;
            justify-content: space-between;
            max-width: 1350px;
            margin: 0 auto;
            gap: 70px;
          }

          /* --- LEFT COLUMN: TYPOGRAPHY --- */
          .modern-left-content {
            flex: 1;
            max-width: 500px;
          }

          /* Apple-style translucent pill */
          .core-competency-pill {
            display: inline-flex;
            align-items: center;
            background: rgba(255, 255, 255, 0.6);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            color: #1e3a8a;
            font-size: 0.7rem;
            font-weight: 800;
            letter-spacing: 2px;
            text-transform: uppercase;
            padding: 8px 22px;
            border-radius: 100px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.03), inset 0 1px 1px rgba(255,255,255,0.8);
            margin-bottom: 30px;
            border: 1px solid rgba(255,255,255,0.5);
          }

          .modern-title {
            font-size: 3.8rem;
            font-weight: 800;
            color: #0f172a;
            line-height: 1.05;
            margin-bottom: 25px;
            letter-spacing: -0.04em; /* Tighter tracking looks more expensive */
          }

          .text-gradient {
            background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            display: inline-block;
          }

          .modern-description {
            font-size: 1.15rem;
            color: #475569;
            line-height: 1.8;
            margin-bottom: 45px;
            font-weight: 400;
          }

          /* High-End Sweeping Button with Aura */
          .btn-assessment-wrapper {
            position: relative;
            display: inline-block;
          }

          /* The glowing aura behind the button */
          .btn-assessment-wrapper::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background: #1e3a8a;
            border-radius: 100px;
            filter: blur(15px);
            opacity: 0;
            transition: opacity 0.4s ease;
            z-index: 0;
          }

          .btn-assessment-wrapper:hover::before {
            opacity: 0.5;
          }

          .btn-assessment {
            display: inline-flex;
            align-items: center;
            gap: 12px;
            background: #0f172a; 
            color: #fff;
            padding: 16px 40px;
            border-radius: 100px;
            font-size: 1rem;
            font-weight: 600;
            text-decoration: none;
            box-shadow: 0 10px 25px rgba(15, 23, 42, 0.15), inset 0 1px 1px rgba(255,255,255,0.1);
            transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
            border: 1px solid rgba(0,0,0,0.8);
            cursor: pointer;
            position: relative;
            z-index: 1;
          }

          .btn-assessment:hover {
            transform: translateY(-2px);
            background: #1e293b;
          }

          .btn-icon {
            transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          }

          .btn-assessment:hover .btn-icon {
            transform: translateX(6px);
          }

          /* --- RIGHT COLUMN: THE BENTO GRID --- */
          .modern-right-content {
            flex: 1.3;
            display: flex;
            flex-direction: column;
            position: relative;
          }

          .bento-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 22px;
            width: 100%;
          }

          /* MACHINED GLASSMORPHISM - The secret to the premium look */
          .bento-item {
            background: rgba(255, 255, 255, 0.4);
            backdrop-filter: blur(30px);
            -webkit-backdrop-filter: blur(30px);
            /* Double inset shadow simulates a physical glass edge catching light */
            box-shadow: 
              0 15px 35px rgba(0,0,0,0.02),
              inset 0 0 0 1px rgba(255, 255, 255, 0.6),
              inset 0 1px 0 rgba(255, 255, 255, 0.9);
            border-radius: 32px;
            padding: 40px 35px;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
            position: relative;
            overflow: hidden;
            cursor: default;
          }

          /* The colored aura that appears when you hover a specific card */
          .bento-item::before {
            content: '';
            position: absolute;
            top: -50%; left: -50%;
            width: 200%; height: 200%;
            opacity: 0;
            transition: opacity 0.6s ease;
            z-index: 0;
            pointer-events: none;
          }

          .bento-item.glow-navy::before { background: radial-gradient(circle, rgba(30, 58, 138, 0.05) 0%, transparent 60%); }
          .bento-item.glow-orange::before { background: radial-gradient(circle, rgba(217, 119, 6, 0.05) 0%, transparent 60%); }

          .bento-item:hover {
            transform: translateY(-6px); /* A tighter, heavier lift feels more premium */
            background: rgba(255, 255, 255, 0.65);
            box-shadow: 
              0 25px 50px rgba(30, 58, 138, 0.06),
              inset 0 0 0 1px rgba(255, 255, 255, 0.8),
              inset 0 1px 0 rgba(255, 255, 255, 1);
          }

          .bento-item:hover::before {
            opacity: 1;
          }

          /* Content stays above the aura */
          .bento-content-layer {
            position: relative;
            z-index: 1;
            display: flex;
            width: 100%;
          }

          .bento-wide .bento-content-layer {
            flex-direction: row;
            align-items: center;
            gap: 30px;
          }

          .bento-square .bento-content-layer {
            flex-direction: column;
            gap: 24px;
          }

          .bento-wide { grid-column: span 2; }
          .bento-square { grid-column: span 1; }

          /* Icon Engine with Kinetic Physics */
          .bento-icon-wrapper {
            width: 64px;
            height: 64px;
            border-radius: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.6rem;
            flex-shrink: 0;
            box-shadow: 0 10px 20px rgba(0,0,0,0.06), inset 0 1px 1px rgba(255,255,255,0.4);
            transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
          }

          /* Floating effect on card hover */
          .bento-item:hover .bento-icon-wrapper {
            transform: translateY(-5px) scale(1.05);
          }

          .glow-navy .bento-icon-wrapper { background: linear-gradient(135deg, #1e3a8a, #3b82f6); color: #ffffff; }
          .glow-orange .bento-icon-wrapper { background: linear-gradient(135deg, #d97706, #fbbf24); color: #ffffff; }

          /* Typography inside cards */
          .bento-text-content {
            display: flex;
            flex-direction: column;
            gap: 10px;
          }

          .bento-title {
            font-size: 1.3rem;
            color: #0f172a;
            font-weight: 800;
            letter-spacing: -0.02em;
            margin: 0;
          }

          .bento-text {
            font-size: 1rem;
            color: #475569;
            line-height: 1.65;
            font-weight: 500;
            margin: 0;
          }

          /* Responsive Rules */
          @media (max-width: 1024px) {
            .modern-split-layout {
              flex-direction: column;
              text-align: center;
              gap: 70px;
            }
            .modern-left-content {
              max-width: 100%;
              display: flex;
              flex-direction: column;
              align-items: center;
            }
            .bento-wide .bento-content-layer {
              flex-direction: column;
              align-items: center;
              text-align: center;
            }
            .bento-square .bento-content-layer {
              align-items: center;
              text-align: center;
            }
          }

          @media (max-width: 768px) {
            .modern-skills-section { padding: 80px 5%; }
            .modern-title { font-size: 2.8rem; }
            .bento-grid { grid-template-columns: 1fr; gap: 16px; } 
            .bento-wide, .bento-square { grid-column: span 1; padding: 30px 20px; }
          }
        `}
      </style>

      <section className="modern-skills-section">
        <div className="mesh-bg-1"></div>
        <div className="mesh-bg-2"></div>

        <div className="modern-split-layout">
          
          {/* --- LEFT SIDE: TYPOGRAPHY --- */}
          <div className="modern-left-content">
            <RevealContainer>
              <RevealItem>
                <div className="core-competency-pill">Defining The Core Competency</div>
              </RevealItem>
              <RevealItem delayMs={100}>
                <h2 className="modern-title">
                  What is Modern <br/>
                  <span className="text-gradient">Soft Skills?</span>
                </h2>
              </RevealItem>
              <RevealItem delayMs={200}>
                <p className="modern-description">
                  It's the interweaving of interpersonal abilities, emotional intelligence (EQ), 
                  critical thinking, and leadership behaviors that define how high-performing 
                  professionals navigate the modern workplace.
                </p>
              </RevealItem>
              <RevealItem delayMs={300}>
                <div className="btn-assessment-wrapper">
                  <button className="btn-assessment">
                    Get Assessment FREE <FaArrowRight className="btn-icon" />
                  </button>
                </div>
              </RevealItem>
            </RevealContainer>
          </div>

          {/* --- RIGHT SIDE: ULTRA-PREMIUM BENTO GRID --- */}
          <div className="modern-right-content">
            <RevealContainer className="bento-grid">
              {mncReasons.map((item, index) => (
                <RevealItem key={index} delayMs={400 + (index * 100)} className={item.spanClass}>
                  <div className={`bento-item ${item.spanClass} ${item.colorClass}`}>
                    
                    <div className="bento-content-layer">
                      <div className="bento-icon-wrapper">
                        {item.icon}
                      </div>
                      
                      <div className="bento-text-content">
                        <h4 className="bento-title">{item.title}</h4>
                        <p className="bento-text">{item.text}</p>
                      </div>
                    </div>

                  </div>
                </RevealItem>
              ))}
            </RevealContainer>
          </div>

        </div>
      </section>
    </>
  );
}