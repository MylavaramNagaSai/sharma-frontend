import { RevealContainer, RevealItem } from './MotionReveal';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaGlobe } from 'react-icons/fa';

export default function HomeContact() {
  return (
    <section id="contact" className="contact-section" style={{ padding: '0 5% 100px 5%', background: '#fafafa', borderTop: '1px solid #eee' }}>
      <div className="layout-container">
        <RevealContainer className="centered-header" style={{ marginBottom: '40px' }}>
          <RevealItem><div className="location-pill">REACH US INSTANTLY</div></RevealItem>
          <RevealItem><h2 className="section-title">We Are Here To <span className="hero-highlight">Connect With You.</span></h2></RevealItem>
        </RevealContainer>
        <RevealContainer className="contact-grid">
          <RevealItem><div className="ultra-glass-box contact-card glowing-card"><div className="contact-icon-box"><FaMapMarkerAlt /></div><div className="contact-info"><h4>HEADQUARTERS ADDRESS</h4><p>#107, Indulakeview Apartment, Hoskerehalli, Bangalore - 560085</p></div></div></RevealItem>
          <RevealItem><div className="ultra-glass-box contact-card glowing-card"><div className="contact-icon-box"><FaPhoneAlt /></div><div className="contact-info"><h4>PRIMARY PHONE / WHATSAPP</h4><p className="contact-highlight">+91 98866 29578</p></div></div></RevealItem>
          <RevealItem><div className="ultra-glass-box contact-card glowing-card"><div className="contact-icon-box"><FaEnvelope /></div><div className="contact-info"><h4>EMAIL INQUIRIES</h4><p className="contact-highlight">info@sharmasoftskills.com</p></div></div></RevealItem>
          <RevealItem><div className="ultra-glass-box contact-card glowing-card"><div className="contact-icon-box"><FaGlobe /></div><div className="contact-info"><h4>WEBSITE</h4><p className="contact-highlight">sharmasoftskills.com</p></div></div></RevealItem>
        </RevealContainer>
      </div>
    </section>
  );
}