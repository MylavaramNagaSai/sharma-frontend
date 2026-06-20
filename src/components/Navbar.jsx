import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaChevronDown, FaBuilding, FaLaptop, 
  FaUserGraduate, FaAward, FaVideo, FaBookOpen, 
  FaQuestionCircle, FaUsers, FaHistory, FaGraduationCap,
  FaHandshake, FaUserTie, FaMoneyCheckAlt, FaRegCalendarAlt, FaFileDownload, FaPhoneAlt
} from 'react-icons/fa';
import '../styles/global.css';

// --- IMPORT YOUR LOGO HERE ---
import logoImage from '../assets/logo.png'; 

export default function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState(null);

  const handleMouseEnter = (menuName) => setActiveDropdown(menuName);
  const handleMouseLeave = () => setActiveDropdown(null);

  // --- SENIOR-LEVEL POLISHED STYLES ---
  
  const headerWrapperStyle = {
    position: 'fixed',
    top: '25px', 
    left: '3%',
    width: '94%',
    display: 'flex',
    justifyContent: 'space-between', 
    alignItems: 'center', 
    zIndex: 1000,
    pointerEvents: 'none' 
  };

  // 1. The Logo Pill (Prominent and balanced)
  const logoCardStyle = {
    pointerEvents: 'auto', 
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '8px 28px', 
    background: 'rgba(255, 255, 255, 0.85)', 
    backdropFilter: 'blur(20px) saturate(160%)',
    WebkitBackdropFilter: 'blur(20px) saturate(160%)',
    border: '1px solid rgba(255, 255, 255, 0.8)',
    borderRadius: '100px', 
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)', 
    textDecoration: 'none',
    flexShrink: 0 
  };

  // 2. The Nav Pill (Refined typography and spacing)
  const navPillStyle = {
    pointerEvents: 'auto', 
    display: 'flex',
    alignItems: 'center',
    gap: '24px', 
    padding: '8px 12px 8px 30px', 
    background: 'rgba(255, 255, 255, 0.85)',
    backdropFilter: 'blur(20px) saturate(160%)',
    WebkitBackdropFilter: 'blur(20px) saturate(160%)',
    border: '1px solid rgba(255, 255, 255, 0.8)',
    borderRadius: '100px', 
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
    flexShrink: 0 
  };

  const dropdownContainerStyle = {
    position: 'relative',
    padding: '12px 0', 
    cursor: 'pointer'
  };

  // 3. Dropdown Menu (Clean and readable)
  const dropdownMenuStyle = {
    position: 'absolute',
    top: '100%',
    left: '50%',
    transform: 'translateX(-50%)',
    background: 'rgba(255, 255, 255, 0.98)', 
    backdropFilter: 'blur(30px)',
    border: '1px solid rgba(0, 0, 0, 0.08)', 
    borderRadius: '16px', 
    padding: '8px',
    minWidth: '240px', 
    boxShadow: '0 15px 35px rgba(0, 0, 0, 0.08)', 
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    zIndex: 1000
  };

  const linkStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '10px 14px',
    textDecoration: 'none',
    color: '#222',
    borderRadius: '10px',
    fontSize: '0.85rem',
    fontWeight: '600',
    transition: 'background 0.2s ease, color 0.2s ease' // Smooth hover transition without underlines
  };

  // Shared style for top-level nav items (Title Case, no underlines)
  const topLevelNavStyle = {
    display: 'flex', 
    alignItems: 'center', 
    gap: '6px', 
    color: '#111', 
    fontWeight: '600', 
    fontSize: '0.9rem', // Increased size for readability
    textDecoration: 'none', // Strictly disables underlines
    transition: 'color 0.2s ease'
  };

  return (
    <div style={headerWrapperStyle}>
      
      {/* ========================================= */}
      {/* ELEMENT 1: LOGO PILL (LEFT)               */}
      {/* ========================================= */}
      <Link to="/" style={logoCardStyle}>
        <img 
          src={logoImage} 
          alt="Sharma Soft Skills" 
          style={{ 
            height: '70px', // INCREASED: Perfect balance of prominence and elegance
            width: 'auto', 
            objectFit: 'contain'
          }} 
        />
      </Link>

      {/* ========================================= */}
      {/* ELEMENT 2: SLEEK NAV PILL (RIGHT)         */}
      {/* ========================================= */}
      <nav style={navPillStyle}>
        
        <Link to="/" style={topLevelNavStyle}>Home</Link>
        
        {/* ABOUT */}
        <div style={dropdownContainerStyle} onMouseEnter={() => handleMouseEnter('about')} onMouseLeave={handleMouseLeave}>
          <span style={topLevelNavStyle}>
            Programs <FaChevronDown style={{ fontSize: '0.6rem', color: '#666', transition: 'transform 0.2s', transform: activeDropdown === 'about' ? 'rotate(180deg)' : 'rotate(0)' }}/>
          </span>
          {activeDropdown === 'Programs' && (
            <div style={dropdownMenuStyle} className="popup-anim">
              <Link to="/legacy" style={linkStyle} className="dropdown-item"><FaHistory color="#d97706"/> Our Legacy & Mission</Link>
              <Link to="/trainers" style={linkStyle} className="dropdown-item"><FaUsers color="#d97706"/> Leadership & Mentors</Link>
              <Link to="/accreditations" style={linkStyle} className="dropdown-item"><FaAward color="#d97706"/> Accreditations</Link>
            </div>
          )}
        </div>

       

        {/* ADMISSIONS */}
        <div style={dropdownContainerStyle} onMouseEnter={() => handleMouseEnter('admissions')} onMouseLeave={handleMouseLeave}>
          <span style={topLevelNavStyle}>
            Objectives <FaChevronDown style={{ fontSize: '0.6rem', color: '#666', transition: 'transform 0.2s', transform: activeDropdown === 'admissions' ? 'rotate(180deg)' : 'rotate(0)' }}/>
          </span>
          {activeDropdown === 'Objectives' && (
            <div style={dropdownMenuStyle} className="popup-anim">
              <Link to="/batches" style={linkStyle} className="dropdown-item"><FaRegCalendarAlt color="#d97706"/> Upcoming Batches</Link>
              <Link to="/fees" style={linkStyle} className="dropdown-item"><FaMoneyCheckAlt color="#d97706"/> Fee Structure</Link>
              <Link to="/counseling" style={linkStyle} className="dropdown-item"><FaVideo color="#d97706"/> Book Free Counseling</Link>
            </div>
          )}
        </div>

        {/* SUCCESS */}
        <div style={dropdownContainerStyle} onMouseEnter={() => handleMouseEnter('success')} onMouseLeave={handleMouseLeave}>
          <span style={topLevelNavStyle}>
            Careers <FaChevronDown style={{ fontSize: '0.6rem', color: '#666', transition: 'transform 0.2s', transform: activeDropdown === 'success' ? 'rotate(180deg)' : 'rotate(0)' }}/>
          </span>
          {activeDropdown === 'Careers' && (
            <div style={dropdownMenuStyle} className="popup-anim">
              <Link to="/placements" style={linkStyle} className="dropdown-item"><FaGraduationCap color="#d97706"/> Alumni Placements</Link>
              <Link to="/testimonials" style={linkStyle} className="dropdown-item"><FaVideo color="#d97706"/> Video Testimonials</Link>
              <Link to="/verify" style={linkStyle} className="dropdown-item"><FaAward color="#d97706"/> Verify Certificate</Link>
            </div>
          )}
        </div>

        {/* EMPLOYERS */}
        <div style={dropdownContainerStyle} onMouseEnter={() => handleMouseEnter('employers')} onMouseLeave={handleMouseLeave}>
          <span style={topLevelNavStyle}>
            About Us <FaChevronDown style={{ fontSize: '0.6rem', color: '#666', transition: 'transform 0.2s', transform: activeDropdown === 'employers' ? 'rotate(180deg)' : 'rotate(0)' }}/>
          </span>
          {activeDropdown === 'About Us' && (
            <div style={dropdownMenuStyle} className="popup-anim">
              <Link to="/hire" style={linkStyle} className="dropdown-item"><FaHandshake color="#d97706"/> Hire Our Alumni</Link>
              <Link to="/corporate" style={linkStyle} className="dropdown-item"><FaBuilding color="#d97706"/> Corporate Workshops</Link>
              <Link to="/assessments" style={linkStyle} className="dropdown-item"><FaBookOpen color="#d97706"/> Skill Assessments</Link>
            </div>
          )}
        </div>

        {/* RESOURCES */}
        <div style={dropdownContainerStyle} onMouseEnter={() => handleMouseEnter('Verify Certificat')} onMouseLeave={handleMouseLeave}>
          <span style={topLevelNavStyle}>
            Verify Certificate <FaChevronDown style={{ fontSize: '0.6rem', color: '#666', transition: 'transform 0.2s', transform: activeDropdown === 'resources' ? 'rotate(180deg)' : 'rotate(0)' }}/>
          </span>
          {activeDropdown === 'Verify Certificate' && (
            <div style={dropdownMenuStyle} className="popup-anim">
              <Link to="/webinars" style={linkStyle} className="dropdown-item">
                <FaVideo color="#d97706"/> Webinars <span style={{ fontSize: '0.6rem', background: '#ef4444', color: '#fff', padding: '2px 6px', borderRadius: '8px', marginLeft: 'auto', fontWeight: 'bold' }}>LIVE</span>
              </Link>
              <Link to="/guide" style={linkStyle} className="dropdown-item"><FaFileDownload color="#d97706"/> Prep Kit</Link>
              <Link to="/#faq" style={linkStyle} className="dropdown-item"><FaQuestionCircle color="#d97706"/> FAQs</Link>
            </div>
          )}
        </div>

        <Link to="/contact" style={topLevelNavStyle}>Contact</Link>

        {/* PHONE & CTA BUNDLE */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginLeft: '10px' }}>
          <a href="tel:+919886629578" style={{ display: 'flex', alignItems: 'center', gap: '6px', textDecoration: 'none', color: '#333', fontWeight: '700', fontSize: '0.85rem' }}>
            <FaPhoneAlt style={{ color: '#d97706' }}/> <span className="hide-on-mobile">+91 98866 29578</span>
          </a>

          <a href="https://wa.me/919886629578" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
            <button style={{ 
              background: '#0a0a0a', 
              color: '#fff', 
              padding: '12px 24px', 
              borderRadius: '100px', 
              fontSize: '0.85rem', 
              fontWeight: '700', 
              border: 'none', 
              cursor: 'pointer',
              boxShadow: '0 4px 14px rgba(0,0,0,0.15)',
              transition: 'transform 0.2s ease, background 0.2s ease'
            }}>
              Book Free Demo
            </button>
          </a>
        </div>

      </nav>
    </div>
  );
}