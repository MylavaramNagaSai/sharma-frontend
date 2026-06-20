import { RevealContainer, RevealItem } from './MotionReveal';
import { FaUsers, FaBriefcase } from 'react-icons/fa';

export default function Trainers() {
  return (
    <section className="trainers-section" style={{ padding: '150px 5% 100px 5%', minHeight: '100vh' }}>
      <div className="layout-container">
        <RevealContainer className="centered-header" style={{ marginBottom: '50px' }}>
          <RevealItem>
            <h2 className="section-title">About Soft Skills <span className="hero-highlight">Trainers</span></h2>
          </RevealItem>
          <RevealItem>
            <p className="hero-subtitle" style={{ maxWidth: '700px' }}>
              Learn from industry veterans who bring decades of real-world corporate and academic experience to every session.
            </p>
          </RevealItem>
        </RevealContainer>

        <RevealContainer className="trainers-grid">
          <RevealItem>
            <div className="ultra-glass-box trainer-card glowing-card">
              <div className="trainer-header">
                <div className="trainer-avatar">KP</div>
                <div className="trainer-title-block">
                  <h3 className="trainer-name">Dr. K. P. Sharma</h3>
                  <p className="trainer-role">Founder & Lead Trainer • Professor of English • Motivational Speaker</p>
                </div>
              </div>
              <div className="trainer-body">
                <p className="trainer-bio">
                  Dr. K. P. Sharma is a distinguished Professor of English, Soft Skills Trainer, and Founder of Sharma Soft Skills, with more than 40+ years of professional experience. He has trained more than 1 million+ students and professionals across India.
                </p>
                <div className="trainer-stats">
                  <span className="stat-pill amber"><FaUsers className="stat-icon"/> 1 Million+ Students</span>
                  <span className="stat-pill blue"><FaBriefcase className="stat-icon"/> 40+ Years Experience</span>
                </div>
              </div>
            </div>
          </RevealItem>

          <RevealItem>
            <div className="ultra-glass-box trainer-card glowing-card">
              <div className="trainer-header">
                <div className="trainer-avatar">KP</div>
                <div className="trainer-title-block">
                  <h3 className="trainer-name">Kalyani P</h3>
                  <p className="trainer-role">Co-Founder • Certified Soft Skills Trainer • HR Professional</p>
                </div>
              </div>
              <div className="trainer-body">
                <p className="trainer-bio">
                  Kalyani P is a highly experienced Certified Soft Skills Trainer and HR Professional with 18+ years of corporate HR experience at Reliance Industries and Tata Consultancy Services. She has trained 20,000+ students in colleges.
                </p>
                <div className="trainer-stats">
                  <span className="stat-pill amber"><FaUsers className="stat-icon"/> 20,000+ Students</span>
                  <span className="stat-pill blue"><FaBriefcase className="stat-icon"/> 18+ Years HR</span>
                </div>
              </div>
            </div>
          </RevealItem>
        </RevealContainer>
      </div>
    </section>
  );
}