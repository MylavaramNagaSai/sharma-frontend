import { Link } from 'react-router-dom';
import { 
  FaYoutube, FaTwitter, FaWhatsapp, FaFacebookF, 
  FaInstagram, FaLinkedinIn, FaPhoneAlt, FaEnvelope, FaShieldAlt 
} from 'react-icons/fa';
import { FaThreads } from 'react-icons/fa6';

export default function Footer({ openCareers, openAdmin }) {
  return (
    <footer className="elite-footer">
      <div className="layout-container footer-grid">
        
        <div className="footer-col brand-col">
          <div className="footer-logo">
            <span className="logo-primary" style={{color: '#fff'}}>SHARMA</span><br/>
            <span className="logo-secondary" style={{color: '#d97706'}}>SOFT SKILLS</span>
          </div>
          <p className="footer-bio">
            Empowering students, professionals, and entrepreneurs with world-class communication and leadership skills. Your journey to corporate excellence begins here.
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/programs">Our Programs</Link>
          <Link to="/trainers">About Trainers</Link>
          <Link to="/verify">Verify Certificate</Link>
        </div>

        <div className="footer-col">
          <h4>Company & Legal</h4>
          <a href="#" onClick={(e) => { e.preventDefault(); openCareers(); }}>Careers</a>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms-conditions">Terms & Conditions</Link>
          <Link to="/refund-policy">Refund Policy</Link>
          <a href="#" onClick={(e) => { e.preventDefault(); openAdmin(); }} style={{ color: '#d97706', marginTop: '10px' }}>
            Admin Login <FaShieldAlt style={{fontSize:'0.8rem'}}/>
          </a>
        </div>

        <div className="footer-col">
          <h4>Find Us On</h4>
          <div className="footer-socials">
            <a href="https://www.youtube.com/@sharmasoftskillsschool" className="social-link"><FaYoutube /></a>

            <a href="https://whatsapp.com/channel/0029VbD2voSJkK7FBlkYD41w" className="social-link"><FaWhatsapp /></a>
            <a href="https://www.facebook.com/kalyaniparamathmuni" className="social-link"><FaFacebookF /></a>
            <a href="https://www.instagram.com/kalyaniraopv" className="social-link"><FaInstagram /></a>
            <a href="https://www.linkedin.com/in/kalyaniparamathmuni" className="social-link"><FaLinkedinIn /></a>
          </div>
          <div className="footer-reach-us">
            <h4>Reach Us</h4>
            <p><FaPhoneAlt className="footer-reach-icon"/> +91 9886629578</p>
            <p><FaEnvelope className="footer-reach-icon"/> contact@sharmasoftskills.com</p>
          </div>
        </div>

      </div>
      
      <div className="footer-bottom" style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr auto 1fr', 
        alignItems: 'center', 
        width: '100%',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        paddingTop: '20px'
      }}>
        <p style={{ margin: 0, textAlign: 'left', color: '#888', fontSize: '0.9rem' }}>
          © {new Date().getFullYear()} Sharma Soft Skills.
        </p>
        <p style={{ margin: 0, textAlign: 'center', fontSize: '0.85rem', color: '#888', letterSpacing: '0.5px' }}>
          Designed & Developed by <a href="https://www.mylavaramsai.me/" target="_blank" rel="noopener noreferrer" style={{ color: '#d97706', textDecoration: 'none', fontWeight: '600' }}>Mylavaram Naga Sai</a>
        </p>
        <p style={{ margin: 0, textAlign: 'right', color: '#888', fontSize: '0.9rem' }}>
          All rights reserved.
        </p>
      </div>
    </footer>
  );
}