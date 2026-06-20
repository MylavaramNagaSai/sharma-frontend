import { RevealContainer, RevealItem } from './MotionReveal';
import { FaMicrophone, FaChalkboardTeacher, FaUserTie, FaFileAlt, FaChartLine, FaStar } from 'react-icons/fa';

export default function Programs({ programs, isLoading }) {
  const renderIcon = (iconName) => {
    switch(iconName) {
      case 'FaMicrophone': return <FaMicrophone />;
      case 'FaChalkboardTeacher': return <FaChalkboardTeacher />;
      case 'FaUserTie': return <FaUserTie />;
      case 'FaFileAlt': return <FaFileAlt />;
      case 'FaChartLine': return <FaChartLine />;
      default: return <FaStar />;
    }
  };

  return (
    <section className="programs-section" style={{ padding: '150px 5% 100px 5%', minHeight: '100vh' }}>
      <div className="layout-container">
        <RevealContainer className="centered-header" style={{ marginBottom: '50px' }}>
          <RevealItem>
            <h2 className="section-title">Our <span className="hero-highlight">Programs</span></h2>
          </RevealItem>
          <RevealItem>
            <p className="hero-subtitle" style={{ maxWidth: '600px' }}>
              Comprehensive training programs designed for Bangalore's IT and corporate job market.
            </p>
          </RevealItem>
        </RevealContainer>

        <RevealContainer className="programs-grid">
          {isLoading ? (
            <div style={{ textAlign: 'center', width: '100%' }}><p style={{ color: '#666' }}>Loading programs...</p></div>
          ) : programs.length > 0 ? (
            programs.map((prog) => (
              <RevealItem key={prog.id}>
                <div className="ultra-glass-box program-card glowing-card">
                  <div className="program-icon-box">{renderIcon(prog.icon)}</div>
                  <h3 className="program-title">{prog.title}</h3>
                  <ul className="program-list">
                    {prog.features.split('\n').map((feature, i) => (
                      <li key={i}>{feature}</li>
                    ))}
                  </ul>
                </div>
              </RevealItem>
            ))
          ) : (
            <div style={{ textAlign: 'center', width: '100%' }}><p style={{ color: '#666' }}>No programs available.</p></div>
          )}
        </RevealContainer>
      </div>
    </section>
  );
}