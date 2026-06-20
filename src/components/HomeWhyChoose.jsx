import { RevealContainer, RevealItem } from './MotionReveal';
import { 
  FaBuilding, 
  FaLaptop, 
  FaAward, 
  FaUsers, 
  FaChalkboardTeacher, 
  FaGlobe,
  FaArrowRight
} from 'react-icons/fa';

export default function HomeWhyChoose() {
  const advantageData = [
    {
      title: "Corporate Practical Learning",
      description: "We abandon outdated textbooks to train you exclusively for real-world business scenarios, ensuring you are day-one ready.",
      icon: <FaBuilding />,
      badgeClass: "badge-navy",
      watermarkClass: "watermark-navy",
      delay: 100
    },
    {
      title: "Hybrid Flexibility",
      description: "Seamlessly transition between immersive in-person sessions and high-fidelity online modules built for the working professional.",
      icon: <FaLaptop />,
      badgeClass: "badge-orange",
      watermarkClass: "watermark-orange",
      delay: 200
    },
    {
      title: "Placement Assistance",
      description: "Gain an unfair advantage with a direct, fast-tracked pipeline to MNC interviews through our deeply entrenched corporate network.",
      icon: <FaAward />,
      badgeClass: "badge-navy",
      watermarkClass: "watermark-navy",
      delay: 300
    },
    {
      title: "Ongoing Mentor Network",
      description: "Your journey doesn't end at placement. Gain lifetime access to an elite alumni network currently leading teams at Infosys, TCS, and Accenture.",
      icon: <FaUsers />,
      badgeClass: "badge-orange",
      watermarkClass: "watermark-orange",
      delay: 400
    },
    {
      title: "Personalized Feedback",
      description: "Generic advice fails. We provide rigorous, 1-on-1 coaching and micro-analysis with every single soft skills module you complete.",
      icon: <FaChalkboardTeacher />,
      badgeClass: "badge-navy",
      watermarkClass: "watermark-navy",
      delay: 500
    },
    {
      title: "Global Mindset",
      description: "Learn to seamlessly adapt your communication style to thrive within the diverse, cross-cultural environments of multinational contexts.",
      icon: <FaGlobe />,
      badgeClass: "badge-orange",
      watermarkClass: "watermark-orange",
      delay: 600
    }
  ];

  return (
    <>
      <style>
        {`
          .advantage-section {
            padding: 100px 5% 160px 5%; /* Extra padding at bottom for zig-zag and expansion */
            position: relative;
            z-index: 5;
            background: transparent;
            /* Critical: removed overflow:hidden so the hovering cards aren't clipped */
          }

          /* --- PREMIUM LIGHTING MESH --- */
          .advantage-section::before {
            content: '';
            position: absolute;
            top: 40%;
            right: -10%;
            width: 800px;
            height: 800px;
            background: radial-gradient(circle, rgba(30, 58, 138, 0.04) 0%, transparent 60%);
            filter: blur(80px);
            z-index: -1;
            pointer-events: none;
          }

          /* --- HEADER --- */
          .advantage-header {
            text-align: center;
            margin-bottom: 70px;
            display: flex;
            flex-direction: column;
            align-items: center;
          }

          .advantage-pill {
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

          .advantage-title {
            font-size: 3.2rem;
            font-weight: 800;
            color: #0f172a;
            line-height: 1.1;
            letter-spacing: -0.03em;
            margin: 0;
          }

          .text-gradient-navy {
            background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            display: inline-block;
          }

          /* --- ENGINEERED ZIG-ZAG GRID --- */
          .adv-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 25px;
            max-width: 1150px; 
            margin: 0 auto;
          }

          .adv-grid > div {
            width: 100%;
            display: flex;
            position: relative;
            z-index: 1;
            /* Hardware acceleration for smooth transitions */
            will-change: z-index; 
          }

          /* ZIG-ZAG ARCHITECTURE: Pushes every middle column down perfectly */
          @media (min-width: 1025px) {
            .adv-grid > div:nth-child(3n + 2) {
              transform: translateY(60px);
            }
          }

          /* Instantly forces the hovered container to the very top layer */
          .adv-grid > div:hover {
            z-index: 100;
            transition: z-index 0s ease 0s;
          }

          /* --- THE STATIC BASE CONTAINER --- */
          .adv-card-wrapper {
            position: relative;
            width: 100%;
            height: 220px; /* Small, cute, compact initial height */
            perspective: 1500px; 
            cursor: pointer;
          }

          /* --- THE ABSOLUTE POP-OUT ENGINE (No Page Shifting) --- */
          .adv-flip-inner {
            position: absolute;
            /* Anchors exactly to the 220px wrapper edges */
            top: 0; left: 0; right: 0; bottom: 0; 
            transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
            transform-style: preserve-3d;
            box-shadow: 0 10px 25px rgba(0,0,0,0.03);
            border-radius: 28px;
            will-change: top, bottom, left, right, transform, box-shadow;
          }

          /* When hovered: Physically expand boundaries outwards in absolute space AND flip */
          .adv-grid > div:hover .adv-flip-inner {
            top: -20px;    /* Breaks out UP */
            bottom: -40px; /* Breaks out DOWN (making room for the bio text) */
            left: -15px;   /* Breaks out LEFT */
            right: -15px;  /* Breaks out RIGHT */
            transform: rotateY(180deg);
            /* Massive, ultra-premium soft shadow gives it physical levitation */
            box-shadow: 0 40px 80px rgba(15, 23, 42, 0.2); 
          }

          /* Shard Pseudo-elements */
          .adv-flip-inner::before, .adv-flip-inner::after,
          .adv-shard-3, .adv-shard-4 {
            content: '';
            position: absolute;
            top: 50%; left: 50%;
            width: 60px; height: 60px;
            background: rgba(255, 255, 255, 0.9);
            border: 1px solid rgba(255,255,255,1);
            border-radius: 12px;
            filter: blur(8px);
            opacity: 0;
            transform-origin: center center;
            z-index: 0;
            pointer-events: none;
          }

          .adv-flip-inner::before { transform: translate(-50%, -50%) rotate(45deg); }
          .adv-flip-inner::after { transform: translate(-50%, -50%) rotate(-45deg); }
          .adv-shard-3 { transform: translate(-50%, -50%) rotate(135deg); }
          .adv-shard-4 { transform: translate(-50%, -50%) rotate(-135deg); }

          /* Hiding front content instantly on flip */
          .adv-grid > div:hover .front-content-layer,
          .adv-grid > div:hover .watermark-icon {
            opacity: 0;
            transition: opacity 0.1s ease 0s; 
          }

          /* Explode Animations */
          .adv-grid > div:hover .adv-flip-inner::before { animation: advExplode1 0.4s ease-out 0.05s both; }
          .adv-grid > div:hover .adv-flip-inner::after { animation: advExplode2 0.4s ease-out 0.05s both; }
          .adv-grid > div:hover .adv-shard-3 { animation: advExplode3 0.4s ease-out 0.05s both; }
          .adv-grid > div:hover .adv-shard-4 { animation: advExplode4 0.4s ease-out 0.05s both; }

          @keyframes advExplode1 { 0% { opacity: 0; transform: translate(-50%, -50%) scale(0); } 30% { opacity: 1; } 100% { opacity: 0; transform: translate(-150%, -150%) scale(1.5) rotate(120deg); filter: blur(0px); } }
          @keyframes advExplode2 { 0% { opacity: 0; transform: translate(-50%, -50%) scale(0); } 30% { opacity: 1; } 100% { opacity: 0; transform: translate(50%, -150%) scale(1.5) rotate(-120deg); filter: blur(0px); } }
          @keyframes advExplode3 { 0% { opacity: 0; transform: translate(-50%, -50%) scale(0); } 30% { opacity: 1; } 100% { opacity: 0; transform: translate(-150%, 50%) scale(1.5) rotate(240deg); filter: blur(0px); } }
          @keyframes advExplode4 { 0% { opacity: 0; transform: translate(-50%, -50%) scale(0); } 30% { opacity: 1; } 100% { opacity: 0; transform: translate(50%, 50%) scale(1.5) rotate(-240deg); filter: blur(0px); } }

          /* --- CARD FACES (FRONT & BACK) --- */
          .adv-face-front, .adv-face-back {
            position: absolute;
            /* Auto-stretches to fill the expanding wrapper */
            inset: 0; 
            -webkit-backface-visibility: hidden; 
            backface-visibility: hidden; 
            border-radius: 28px;
            overflow: hidden;
          }

          /* THE FRONT (Centered, Icon Focused, Compact) */
          .adv-face-front {
            background: linear-gradient(145deg, rgba(255,255,255,1) 0%, rgba(248,250,252,0.9) 100%);
            border: 1px solid rgba(255, 255, 255, 0.9);
            padding: 25px 20px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
          }

          /* THE BACK (Expanded, Rich Light Glassmorphism) */
          .adv-face-back {
            background: linear-gradient(145deg, #ffffff 0%, #f8fafc 100%);
            color: #0f172a;
            transform: rotateY(180deg); 
            padding: 35px 25px;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            justify-content: center;
            border: 1px solid rgba(255,255,255,0.9);
            box-shadow: inset 0 0 20px rgba(0,0,0,0.02); 
          }

          /* --- KINETIC ICON WATERMARK --- */
          .watermark-icon {
            position: absolute;
            bottom: -20px;
            right: -20px;
            font-size: 10rem;
            z-index: 0;
            transition: opacity 0.5s ease 0.1s; 
            pointer-events: none;
            user-select: none;
          }

          .watermark-navy {
            color: rgba(30, 58, 138, 0.04);
            -webkit-text-stroke: 1px rgba(30, 58, 138, 0.02);
          }

          .watermark-orange {
            color: rgba(217, 119, 6, 0.04);
            -webkit-text-stroke: 1px rgba(217, 119, 6, 0.02);
          }

          /* Sweeping Shine */
          .adv-face-front::after {
            content: '';
            position: absolute;
            top: 0; left: -150%;
            width: 100%; height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent);
            transform: skewX(-20deg);
            transition: left 0.7s ease;
          }
          .adv-grid > div:hover .adv-face-front::after {
            left: 150%;
          }

          /* --- FRONT ELEMENTS --- */
          .front-content-layer {
            position: relative;
            z-index: 1; 
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            width: 100%;
            height: 100%;
            transition: opacity 0.5s ease 0.1s; 
          }

          .front-icon-wrapper {
            width: 55px; 
            height: 55px;
            border-radius: 16px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.4rem; 
            box-shadow: 0 10px 20px rgba(0,0,0,0.06), inset 0 1px 1px rgba(255,255,255,0.3);
            margin-bottom: 20px;
          }

          .badge-navy { background: linear-gradient(135deg, #1e3a8a, #3b82f6); color: #ffffff; }
          .badge-orange { background: linear-gradient(135deg, #d97706, #fbbf24); color: #ffffff; }

          .adv-card-title {
            font-size: 1.15rem; 
            color: #0f172a;
            font-weight: 800;
            letter-spacing: -0.02em;
            margin: 0;
            line-height: 1.3;
            text-align: center;
          }

          /* --- BACK VIEW ELEMENTS --- */
          .back-icon-mini {
            font-size: 1.3rem;
            color: #d97706;
            margin-bottom: 12px;
          }

          .back-title {
            font-size: 1.05rem;
            color: #1e3a8a; 
            margin: 0 0 12px 0; 
            font-weight: 800;
            line-height: 1.2;
          }

          .back-desc {
            font-size: 0.9rem;
            color: #475569; 
            line-height: 1.6;
            font-weight: 500;
            margin: 0 0 15px 0;
            opacity: 0; 
          }

          .back-cta {
            font-size: 0.8rem;
            color: #d97706;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 1px;
            display: flex;
            align-items: center;
            gap: 5px;
            opacity: 0;
          }

          /* Cascading reveal as the card expands */
          .adv-grid > div:hover .back-title { animation: slideInUp 0.4s ease-out 0.2s both; }
          .adv-grid > div:hover .back-desc { animation: slideInUp 0.4s ease-out 0.3s both; }
          .adv-grid > div:hover .back-cta { animation: slideInUp 0.4s ease-out 0.4s both; }

          @keyframes slideInUp {
            0% { opacity: 0; transform: translateY(15px); }
            100% { opacity: 1; transform: translateY(0); }
          }

          /* --- MOBILE GRACEFUL DEGRADATION --- */
          @media (max-width: 1024px) {
            .adv-grid { grid-template-columns: repeat(2, 1fr); gap: 20px; max-width: 800px; padding-bottom: 0; }
            /* Disable Zig-Zag on mobile/tablet to avoid weird gaps */
            .adv-grid > div:nth-child(3n + 2) { transform: none; }
          }
          @media (max-width: 768px) {
            .advantage-title { font-size: 2.8rem; }
            .adv-grid { grid-template-columns: 1fr; gap: 20px; max-width: 400px; }
            .watermark-icon { font-size: 9rem; } 
          }
        `}
      </style>

      <section id="programs" className="advantage-section">
        
        <div className="advantage-header">
          <RevealContainer>
            <RevealItem>
              <div className="advantage-pill">Industry Recognized</div>
            </RevealItem>
            <RevealItem delayMs={100}>
              <h2 className="advantage-title">
                The Sharma Advantage. <br/>
                <span className="text-gradient-navy">Built for Excellence.</span>
              </h2>
            </RevealItem>
          </RevealContainer>
        </div>

        {/* ENGINEERED ZIG-ZAG POP-OUT GRID */}
        <RevealContainer className="adv-grid">
          {advantageData.map((item, index) => (
            <RevealItem key={index} delayMs={item.delay}>
              
              <div className="adv-card-wrapper">
                <div className="adv-flip-inner">
                  
                  {/* Shards for blast effect */}
                  <div className="adv-shard-3"></div>
                  <div className="adv-shard-4"></div>
                  
                  {/* --- FRONT OF CARD (Compact View) --- */}
                  <div className="adv-face-front">
                    
                    {/* The Kinetic Icon Watermark */}
                    <div className={`watermark-icon ${item.watermarkClass}`}>
                      {item.icon}
                    </div>
                    
                    <div className="front-content-layer">
                      <div className={`front-icon-wrapper ${item.badgeClass}`}>
                        {item.icon}
                      </div>
                      <h4 className="adv-card-title">{item.title}</h4>
                    </div>

                  </div>

                  {/* --- BACK OF CARD (Expanded Detailed View) --- */}
                  <div className="adv-face-back">
                    {item.icon && <div className="back-icon-mini">{item.icon}</div>}
                    <h5 className="back-title">{item.title}</h5>
                    <p className="back-desc">{item.description}</p>
                    <div className="back-cta">Learn More <FaArrowRight /></div>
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