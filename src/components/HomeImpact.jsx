import { RevealContainer, RevealItem } from './MotionReveal';
import AnimatedCounter from './AnimatedCounter';
import { 
  FaCheckCircle, 
  FaUsers, 
  FaBriefcase, 
  FaSyncAlt, 
  FaChartLine, 
  FaShieldAlt,
  FaQuoteLeft
} from 'react-icons/fa';

export default function HomeImpact() {
  const impactData = [
    {
      target: 92,
      title: "Interpersonal Performance",
      icon: <FaUsers />,
      colorClass: "icon-navy",
      delay: 100,
      bio: "Mastering active listening and empathy transforms teamwork and builds lasting professional trust."
    },
    {
      target: 85,
      title: "Corporate Competency",
      icon: <FaBriefcase />,
      colorClass: "icon-orange",
      delay: 200,
      bio: "Navigating office dynamics and communicating effectively dramatically drives leadership potential."
    },
    {
      target: 40,
      title: "Adaptability Rate",
      icon: <FaSyncAlt />,
      colorClass: "icon-navy",
      delay: 300,
      bio: "The ability to pivot quickly in changing environments is the hallmark of modern industry leaders."
    },
    {
      target: 65,
      title: "Satisfaction & Growth",
      icon: <FaChartLine />,
      colorClass: "icon-orange",
      delay: 400,
      bio: "Employees with strong soft skills report higher job satisfaction and much faster career progression."
    },
    {
      target: 50,
      title: "Reduced Disputes",
      icon: <FaShieldAlt />,
      colorClass: "icon-navy",
      delay: 500,
      bio: "Clear, assertive communication drastically minimizes misunderstandings and workplace friction."
    }
  ];

  return (
    <>
      <style>
        {`
          .impact-section-wrapper {
            padding: 80px 5%;
            background: transparent; 
            position: relative;
            z-index: 5;
          }

          /* --- 1. STRICT 5-COLUMN GRID --- */
          .impact-grid-container {
            display: grid;
            grid-template-columns: repeat(5, 1fr); 
            gap: 20px; 
            max-width: 1250px; 
            margin: 0 auto;
          }

          .impact-grid-container > div {
            width: 100%;
            display: flex;
          }

          /* --- 2. THE POP-OUT WRAPPER --- */
          .impact-flip-wrapper {
            position: relative;
            width: 100%;
            height: 230px; /* Cute, compact, and perfectly uniform base height */
            perspective: 1200px;
            z-index: 1;
            cursor: pointer;
            transition: z-index 0s ease 0.6s;
          }

          .impact-flip-wrapper:hover {
            z-index: 50;
            transition: z-index 0s ease 0s;
          }

          /* --- 3. THE BLAST & EXPAND ENGINE --- */
          .impact-flip-inner {
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0; 
            transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.6s ease; 
            transform-style: preserve-3d;
            border-radius: 28px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.03);
          }

          /* Shard Pseudo-elements */
          .impact-flip-inner::before, .impact-flip-inner::after,
          .impact-shard-3, .impact-shard-4 {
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

          .impact-flip-inner::before { transform: translate(-50%, -50%) rotate(45deg); }
          .impact-flip-inner::after { transform: translate(-50%, -50%) rotate(-45deg); }
          .impact-shard-3 { transform: translate(-50%, -50%) rotate(135deg); }
          .impact-shard-4 { transform: translate(-50%, -50%) rotate(-135deg); }

          /* When hovered: Expand dimensions outwards AND flip 180deg */
          .impact-flip-wrapper:hover .impact-flip-inner {
            top: -15px;    /* Expands UP */
            bottom: -35px; /* Expands DOWN to fit text */
            left: -10px;   /* Expands LEFT */
            right: -10px;  /* Expands RIGHT */
            transform: rotateY(180deg);
            box-shadow: 0 30px 60px rgba(30, 58, 138, 0.15); /* Soft, premium shadow */
          }

          /* Trigger Shard Explode Animations */
          .impact-flip-wrapper:hover .impact-flip-inner::before { animation: impExplode1 0.4s ease-out 0.05s both; }
          .impact-flip-wrapper:hover .impact-flip-inner::after { animation: impExplode2 0.4s ease-out 0.05s both; }
          .impact-flip-wrapper:hover .impact-shard-3 { animation: impExplode3 0.4s ease-out 0.05s both; }
          .impact-flip-wrapper:hover .impact-shard-4 { animation: impExplode4 0.4s ease-out 0.05s both; }

          @keyframes impExplode1 { 0% { opacity: 0; transform: translate(-50%, -50%) scale(0); } 30% { opacity: 1; } 100% { opacity: 0; transform: translate(-150%, -150%) scale(1.5) rotate(120deg); filter: blur(0px); } }
          @keyframes impExplode2 { 0% { opacity: 0; transform: translate(-50%, -50%) scale(0); } 30% { opacity: 1; } 100% { opacity: 0; transform: translate(50%, -150%) scale(1.5) rotate(-120deg); filter: blur(0px); } }
          @keyframes impExplode3 { 0% { opacity: 0; transform: translate(-50%, -50%) scale(0); } 30% { opacity: 1; } 100% { opacity: 0; transform: translate(-150%, 50%) scale(1.5) rotate(240deg); filter: blur(0px); } }
          @keyframes impExplode4 { 0% { opacity: 0; transform: translate(-50%, -50%) scale(0); } 30% { opacity: 1; } 100% { opacity: 0; transform: translate(50%, 50%) scale(1.5) rotate(-240deg); filter: blur(0px); } }

          /* Hiding front content instantly on flip */
          .impact-flip-wrapper:hover .impact-face-front {
            opacity: 0;
            transition: opacity 0.1s ease 0s;
          }

          /* --- 4. CARD FACES (FRONT & BACK) --- */
          .impact-face-front, .impact-face-back {
            position: absolute;
            width: 100%;
            height: 100%;
            -webkit-backface-visibility: hidden; 
            backface-visibility: hidden; 
            border-radius: 28px;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
          }

          /* THE FRONT (Cute Light Mode) */
          .impact-face-front {
            background: linear-gradient(145deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0.7) 100%);
            border: 1px solid rgba(255, 255, 255, 0.9);
            padding: 20px 15px;
            text-align: center;
            transition: opacity 0.5s ease 0.1s; /* Slow return transition */
          }

          /* THE BACK (Premium Light Theme - FIXED TEXT COLORS) */
          .impact-face-back {
            background: linear-gradient(145deg, #ffffff 0%, #f8fafc 100%);
            border: 1px solid rgba(255,255,255,0.9);
            transform: rotateY(180deg); /* Starts flipped backwards */
            padding: 30px 25px;
            text-align: center;
            box-shadow: inset 0 0 20px rgba(0,0,0,0.02);
          }

          /* --- 5. INNER CONTENT STYLING --- */
          
          /* Front Elements */
          .impact-icon-circle {
            width: 50px; 
            height: 50px;
            margin: 0 auto 15px auto;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.2rem; 
            box-shadow: 0 8px 16px rgba(0,0,0,0.08);
          }

          .icon-navy { background: linear-gradient(135deg, #1e3a8a, #3b82f6); color: #ffffff; }
          .icon-orange { background: linear-gradient(135deg, #d97706, #fbbf24); color: #ffffff; }

          .impact-percent-text {
            font-size: 2.4rem; 
            font-weight: 800;
            color: #111;
            margin-bottom: 5px;
            letter-spacing: -0.04em;
            line-height: 1;
          }

          .impact-title-text {
            font-size: 0.9rem; 
            color: #555; 
            font-weight: 600;
            line-height: 1.3;
            margin: 0;
          }

          /* Back Elements - HIGH VISIBILITY */
          .impact-back-icon {
            font-size: 1.6rem;
            color: #d97706; /* Brand orange accent - Crisp & Visible */
            margin-bottom: 15px;
          }

          .impact-bio-text {
            font-size: 0.95rem;
            line-height: 1.6;
            font-weight: 600; /* Bolder for readability */
            color: #475569; /* Rich slate gray - Crisp & Visible */
            margin: 0;
          }

          /* Cascading reveal for back contents */
          .impact-flip-wrapper:hover .impact-face-back * {
            animation: impTextReveal 0.5s ease-out 0.2s both;
          }

          @keyframes impTextReveal {
            0% { opacity: 0; transform: translateY(10px) scale(0.95); }
            100% { opacity: 1; transform: translateY(0) scale(1); }
          }

          /* --- MOBILE GRACEFUL DEGRADATION --- */
          @media (max-width: 1024px) {
            .impact-grid-container { grid-template-columns: repeat(3, 1fr); gap: 20px; }
          }
          @media (max-width: 768px) {
            .impact-grid-container { grid-template-columns: repeat(2, 1fr); gap: 15px; }
            .impact-flip-wrapper { height: 200px; }
          }
          @media (max-width: 480px) {
            .impact-grid-container { grid-template-columns: 1fr; max-width: 300px; }
          }
        `}
      </style>

      <section className="impact-section-wrapper">
        
        {/* HEADER SECTION */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <RevealContainer>
            <RevealItem>
              <div 
                className="location-pill" 
                style={{ 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  background: 'rgba(5, 150, 105, 0.1)', 
                  color: '#059669', 
                  border: 'none', 
                  marginBottom: '15px',
                  padding: '8px 20px',
                  borderRadius: '100px',
                  fontWeight: '700',
                  fontSize: '0.85rem',
                  letterSpacing: '1px'
                }}
              >
                <FaCheckCircle style={{ marginRight: '8px' }}/> IMPACT ANALYSIS
              </div>
            </RevealItem>
            <RevealItem>
              <h2 className="section-title" style={{ fontSize: '2.8rem', fontWeight: '800', color: '#111', letterSpacing: '-0.03em' }}>
                Why Soft Skills Define <br/>
                <span style={{ color: '#d97706' }}>Career Success.</span>
              </h2>
            </RevealItem>
          </RevealContainer>
        </div>

        {/* 3D POP-OUT FLIP GRID */}
        <RevealContainer className="impact-grid-container">
          {impactData.map((stat, index) => (
            <RevealItem key={index} delayMs={stat.delay}>
              
              <div className="impact-flip-wrapper">
                <div className="impact-flip-inner">
                  
                  {/* Shards for blast effect */}
                  <div className="impact-shard-3"></div>
                  <div className="impact-shard-4"></div>

                  {/* --- FRONT OF CARD (Cute & Uniform) --- */}
                  <div className="impact-face-front">
                    <div className={`impact-icon-circle ${stat.colorClass}`}>
                      {stat.icon}
                    </div>
                    <div className="impact-percent-text">
                      <AnimatedCounter target={stat.target} suffix="%" delayMs={1000 + stat.delay} />
                    </div>
                    <h4 className="impact-title-text">{stat.title}</h4>
                  </div>

                  {/* --- BACK OF CARD (Expanded, Light Theme, Visible Text) --- */}
                  <div className="impact-face-back">
                    <FaQuoteLeft className="impact-back-icon" />
                    <p className="impact-bio-text">{stat.bio}</p>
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