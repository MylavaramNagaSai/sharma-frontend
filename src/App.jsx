import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { FaTimes, FaCheckCircle, FaCloudUploadAlt } from 'react-icons/fa';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import Programs from './components/Programs';
import Modules from './components/Modules';
import Trainers from './components/Trainers';
import Verify from './components/Verify';
import Placements from './components/Placements';
import { PrivacyPolicy, TermsConditions, RefundPolicy } from './components/LegalPages';
import WelcomeBanner from './components/WelcomeBanner';

import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

import { countryCodes } from './data/constants';
import './styles/global.css';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

// ==========================================
// 🚀 HARDCODED STATIC DATA
// ==========================================
const STATIC_TESTIMONIALS = [
  { id: '1', name: 'Swapna', role: 'Student', stars: 5, quote: 'She taught me more than a book to succeed in the real world. She helped me build my confidence, communication skills, and time management.', imageUrl: '', videoUrl: '/assets/aa.mp4' },
  { id: '2', name: 'Manal Lashkari', role: 'Student', stars: 5, quote: 'Her teaching style was very practical and easy to understand. She explained us through real-life workplace situations which really built my confidence.', imageUrl: '', videoUrl: '/assets/bb.mp4' },
  { id: '3', name: 'Prashant', role: 'Student', stars: 5, quote: 'The sessions were practical, engaging, and full of real-life examples. I improved my communication, teamwork, leadership, and public speaking.', imageUrl: '', videoUrl: '/assets/cc.mp4' },
  { id: '4', name: 'Pavan Prem', role: 'Student', stars: 5, quote: 'My experience has been very good. The sessions were interactive and easy to understand. The activities and practice sessions helped me overcome stage fear.', imageUrl: '/assets/img1.jpeg', videoUrl: '' },
  { id: '5', name: 'Sri Lakshmi', role: 'EEE Student', stars: 5, quote: "Sharma Sir's training helped me build stronger communication skills, boost my confidence, and create a more professional presence.", imageUrl: '/assets/img2.jpeg', videoUrl: '' },
  { id: '6', name: 'Rajesh', role: 'TCS Employee', stars: 5, quote: "The workshops on presentation skills and communication strategies were excellent and helped raise the bar of our team's communication.", imageUrl: '', videoUrl: '' },
  { id: '7', name: 'Arjun', role: 'Corporate Training Program', stars: 5, quote: "The team-building workshop was engaging, fun, and highly relevant to improving team dynamics in our organisation.", imageUrl: '', videoUrl: '' },
  { id: '8', name: 'Mylavaram Sai', role: 'MCA Student', stars: 5, quote: "The training refined not just my communication, but my overall personality. I now carry myself with confidence and clarity.", imageUrl: '', videoUrl: '' },
  { id: '9', name: 'Krishna', role: 'IBM Employee', stars: 5, quote: "I gained invaluable insights into managing workplace relations, stress, and behaviour. Thank you, Sharma Sir!", imageUrl: '', videoUrl: '' }
];

const STATIC_ANNOUNCEMENTS = [
  { id: '1', message: '🚀 Admissions for the upcoming batch are now open!' }
];

const STATIC_COURSES = []; 
const STATIC_PROGRAMS = []; 

export default function App() {
  const [courses] = useState(STATIC_COURSES);
  const [programs] = useState(STATIC_PROGRAMS);
  const [testimonials] = useState(STATIC_TESTIMONIALS);
  const [announcements] = useState(STATIC_ANNOUNCEMENTS);
  const [isLoading] = useState(false); 

  const [isCareersModalOpen, setIsCareersModalOpen] = useState(false);
  const [careersSuccess, setCareersSuccess] = useState(false);
  const [resumeFileName, setResumeFileName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type !== "application/pdf") {
        alert("Please upload a PDF file only.");
        e.target.value = ""; 
        setResumeFileName("");
      } else {
        setResumeFileName(file.name);
      }
    }
  };

  const handleCareersSubmit = async (e) => {
    e.preventDefault();
    const fileInput = e.target[4];
    if (!fileInput.files[0]) return alert("Please select a PDF resume to upload.");
    setIsSubmitting(true);
    setTimeout(() => {
      setCareersSuccess(true);
      setIsSubmitting(false);
    }, 1500);
  };

  const isLoginPage = window.location.pathname.includes('/admin-login');

  return (
    <Router>
      <ScrollToTop />
      <div className="app-wrapper mesh-background">
        
        {/* --- NAVIGATION & BANNER --- */}
        {!isLoginPage && <Navbar />}
        {!isLoginPage && <WelcomeBanner />}

        <Routes>
          <Route path="/" element={<Home announcements={announcements} testimonials={testimonials} />} />
          <Route path="/programs" element={<Programs programs={programs} isLoading={isLoading} />} />
          <Route path="/modules" element={<Modules courses={courses} isLoading={isLoading} />} />
          <Route path="/trainers" element={<Trainers />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/placements" element={<Placements testimonials={testimonials} />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-conditions" element={<TermsConditions />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />
        </Routes>

        {!isLoginPage && (
          <Footer openCareers={() => setIsCareersModalOpen(true)} openAdmin={() => window.location.href = '/admin-login'} />
        )}

        {isCareersModalOpen && (
          <div className="modal-overlay">
            <div className="ultra-glass-box glass-modal popup-anim">
              <button className="modal-close-btn" onClick={() => { setIsCareersModalOpen(false); setCareersSuccess(false); }}><FaTimes /></button>
              {!careersSuccess ? (
                <div className="modal-content-wrapper">
                  <div className="location-pill" style={{ background: 'rgba(42, 54, 75, 0.1)', color: '#2a364b', border: 'none', marginBottom: '15px' }}>JOIN THE INSTITUTE</div>
                  <h2 className="section-title" style={{ fontSize: '2.2rem', textAlign: 'left', marginBottom: '10px' }}>Build Careers <span className="hero-highlight">With Us</span></h2>
                  <p className="hero-subtitle" style={{ textAlign: 'left', marginBottom: '30px', fontSize: '0.9rem' }}>We are always looking for passionate trainers, mentors, and corporate professionals.</p>

                  <form onSubmit={handleCareersSubmit} className="careers-form">
                    <input type="text" placeholder="Full Name" required className="glass-input" />
                    <div className="phone-input-group">
                      <select className="glass-input custom-select" required defaultValue="+91">
                        {countryCodes.map((country, index) => (
                          <option key={index} value={country.code}>{country.flag} {country.name} ({country.code})</option>
                        ))}
                      </select>
                      <input type="tel" placeholder="Mobile Number" required className="glass-input" style={{ flex: 1 }} />
                    </div>
                    <input type="email" placeholder="Email Address" required className="glass-input" />
                    <div className="file-upload-wrapper">
                      <input type="file" id="resume-upload" accept=".pdf" required onChange={handleFileChange} className="hidden-file-input" />
                      <label htmlFor="resume-upload" className={`file-upload-label ${resumeFileName ? 'has-file' : ''}`}>
                        <FaCloudUploadAlt className="upload-icon" />
                        <span>{resumeFileName ? resumeFileName : "Click to Upload Resume (PDF Only)"}</span>
                      </label>
                    </div>
                    <button type="submit" className="btn-maang-primary" style={{ width: '100%', marginTop: '10px' }} disabled={isSubmitting}>
                      {isSubmitting ? "Processing..." : "Submit Application"}
                    </button>
                  </form>
                </div>
              ) : (
                <div className="success-message-wrapper">
                  <div className="success-icon-circle"><FaCheckCircle /></div>
                  <h3 style={{ fontSize: '1.8rem', fontWeight: 800, margin: '20px 0 10px 0', color: '#111' }}>Application Received!</h3>
                  <p style={{ fontSize: '0.95rem', color: '#555', textAlign: 'center', marginBottom: '20px' }}>Our HR team will start reviewing it immediately.</p>
                  <button onClick={() => { setIsCareersModalOpen(false); setCareersSuccess(false); }} className="btn-maang-secondary" style={{ width: '100%' }}>Done</button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </Router>
  );
}