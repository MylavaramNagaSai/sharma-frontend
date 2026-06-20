import React, { useState, useEffect, useRef } from 'react';
import { FaCheckCircle } from 'react-icons/fa';

// 🚀 Linked exactly to your local images
import imgSharma from '../assets/sharma.jpeg';
import imgKalyani from '../assets/kalyani.jpeg';

// ==========================================
// ⚡ SCROLL ANIMATION ENGINE
// ==========================================
const ScrollReveal = ({ children, direction = "up", delay = 0 }) => {
  const [isVisible, setVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        // Sets to true when entering screen, false when leaving (animates both ways!)
        if (entry.isIntersecting) {
          setVisible(true);
        } else {
          setVisible(false); 
        }
      });
    }, { threshold: 0.15 }); // Triggers when 15% of the element is visible

    const currentRef = domRef.current;
    if (currentRef) observer.observe(currentRef);
    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  return (
    <div
      ref={domRef}
      className={`scroll-reveal-base ${direction} ${isVisible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default function HomeTrainers() {
  return (
    <>
      <style>
        {`
          /* ==========================================
             ANIMATION CSS PHYSICS
          ========================================== */
          .scroll-reveal-base {
            opacity: 0;
            transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
            will-change: opacity, transform;
          }

          /* Starting positions before they scroll into view */
          .scroll-reveal-base.up { transform: translateY(40px); }
          .scroll-reveal-base.left { transform: translateX(-40px); }
          .scroll-reveal-base.right { transform: translateX(40px); }

          /* The state when they enter the screen */
          .scroll-reveal-base.is-visible {
            opacity: 1;
            transform: translate(0, 0);
          }

          /* ==========================================
             YOUR EDITORIAL LAYOUT CSS
          ========================================== */
          .sharma-editorial-section {
            padding: 120px 5%;
            width: 100%;
            max-width: 1250px; 
            margin: 0 auto;
            font-family: 'Inter', -apple-system, sans-serif;
            box-sizing: border-box;
            overflow: hidden; /* Prevents horizontal scrollbars during animations */
          }

          .editorial-header {
            text-align: center;
            margin-bottom: 100px; 
          }

          .editorial-title {
            font-size: 3.5rem;
            font-weight: 900;
            color: #0f172a;
            line-height: 1.1;
            margin-bottom: 20px;
            letter-spacing: -0.04em;
          }

          .editorial-subtitle {
            font-size: 1.15rem;
            color: #475569;
            max-width: 650px;
            margin: 0 auto;
            line-height: 1.7;
          }

          .editorial-row {
            display: flex;
            align-items: center;
            gap: 80px; 
            margin-bottom: 120px; 
          }

          .editorial-row.reverse {
            flex-direction: row-reverse;
          }

          .editorial-image-col {
            flex: 1;
            position: relative;
          }

          .editorial-image-col::before {
            content: '';
            position: absolute;
            top: 20px;
            bottom: -20px;
            left: -20px;
            right: 20px;
            background: #f1f5f9;
            border-radius: 32px;
            z-index: 0;
            transition: transform 0.4s ease;
          }

          .editorial-row.reverse .editorial-image-col::before {
            left: 20px;
            right: -20px;
          }

          .editorial-img {
            width: 100%;
            height: auto;
            border-radius: 24px;
            object-fit: cover;
            position: relative;
            z-index: 1;
            box-shadow: 0 20px 40px -10px rgba(0,0,0,0.1);
            transition: transform 0.5s ease;
          }

          .editorial-row:hover .editorial-img {
            transform: translateY(-5px);
          }

          .editorial-row:hover .editorial-image-col::before {
            transform: translate(10px, -10px);
          }

          .editorial-text-col {
            flex: 1.1;
            display: flex;
            flex-direction: column;
            justify-content: center;
          }

          .editorial-role-tag {
            color: #d97706; 
            font-size: 0.9rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 1.5px;
            margin-bottom: 15px;
            display: flex;
            align-items: center;
            gap: 8px;
          }

          .editorial-name {
            font-size: 2.8rem;
            font-weight: 900;
            color: #0f172a;
            line-height: 1.1;
            margin: 0 0 25px 0;
            letter-spacing: -0.03em;
          }

          .editorial-desc {
            font-size: 1.1rem;
            color: #475569;
            line-height: 1.8;
            margin: 0 0 20px 0;
            text-align: left;
          }

          .editorial-metrics {
            display: flex;
            gap: 50px;
            margin-top: 30px;
            padding-top: 30px;
            border-top: 1px solid #e2e8f0;
          }

          .metric-box {
            display: flex;
            flex-direction: column;
            gap: 4px;
          }

          .metric-value {
            font-size: 2.2rem;
            font-weight: 900;
            color: #2b3648; 
            letter-spacing: -0.02em;
          }

          .metric-label {
            font-size: 0.85rem;
            color: #64748b;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }

          @media (max-width: 950px) {
            .editorial-row, .editorial-row.reverse {
              flex-direction: column;
              gap: 50px;
              text-align: center;
            }
            .editorial-text-col { align-items: center; }
            .editorial-desc { text-align: center; }
            .editorial-metrics { justify-content: center; gap: 30px; }
            .editorial-image-col::before { display: none; }
          }
        `}
      </style>

      <div className="sharma-editorial-section">
        
        {/* HEADER ANIMATES UP */}
        <ScrollReveal direction="up">
          <div className="editorial-header">
            <h2 className="editorial-title">Meet Your Mentors</h2>
            <p className="editorial-subtitle">
              Learn directly from industry veterans who bring decades of real-world corporate and academic excellence to every session.
            </p>
          </div>
        </ScrollReveal>

        {/* ==========================================
            ROW 1: DR. K.P. SHARMA 
        ========================================== */}
        <div className="editorial-row">
          
          {/* IMAGE SLIDES IN FROM THE LEFT */}
          <ScrollReveal direction="left" delay={0}>
            <div className="editorial-image-col">
              <img src={imgSharma} alt="Dr. K.P. Sharma" className="editorial-img" />
            </div>
          </ScrollReveal>

          {/* TEXT SLIDES IN FROM THE RIGHT */}
          <ScrollReveal direction="right" delay={150}>
            <div className="editorial-text-col">
              <div className="editorial-role-tag">
                <FaCheckCircle /> Founder & Lead Trainer
              </div>
              <h3 className="editorial-name">Dr. K. P. Sharma</h3>
              
              <p className="editorial-desc">
                Dr. K. P. Sharma is a distinguished Professor of English, Soft Skills Trainer, Motivational Speaker, Author, and Founder of Sharma Soft Skills.
              </p>
              <p className="editorial-desc">
                With over 40 years of professional experience in education, communication training, and personality development, he has successfully bridged the gap between academic knowledge and corporate readiness for students across the country.
              </p>

              <div className="editorial-metrics">
                <div className="metric-box">
                  <span className="metric-value">1M+</span>
                  <span className="metric-label">Students Trained</span>
                </div>
                <div className="metric-box">
                  <span className="metric-value">40+</span>
                  <span className="metric-label">Years Experience</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

        </div>

        {/* ==========================================
            ROW 2: KALYANI P
        ========================================== */}
        <div className="editorial-row reverse">
          
          {/* IMAGE SLIDES IN FROM THE RIGHT */}
          <ScrollReveal direction="right" delay={0}>
            <div className="editorial-image-col">
              <img src={imgKalyani} alt="Kalyani P" className="editorial-img" />
            </div>
          </ScrollReveal>

          {/* TEXT SLIDES IN FROM THE LEFT */}
          <ScrollReveal direction="left" delay={150}>
            <div className="editorial-text-col">
              <div className="editorial-role-tag">
                <FaCheckCircle /> Co-Founder & HR Professional
              </div>
              <h3 className="editorial-name">Kalyani P</h3>
              
              <p className="editorial-desc">
                Kalyani P is a highly experienced Certified Soft Skills Trainer, HR Professional, and MBA Faculty with over 18 years of corporate HR experience at Reliance Industries and Tata Consultancy Services.
              </p>
              <p className="editorial-desc">
                Recognized for her performance and innovation with a "Best Employee" award, she has taught MBA students at Bangalore University and JNTU, effectively mentoring thousands of students across various leading colleges.
              </p>

              <div className="editorial-metrics">
                <div className="metric-box">
                  <span className="metric-value">20k+</span>
                  <span className="metric-label">Alumni Mentored</span>
                </div>
                <div className="metric-box">
                  <span className="metric-value">18+</span>
                  <span className="metric-label">Years Corporate HR</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

        </div>

      </div>
    </>
  );
}