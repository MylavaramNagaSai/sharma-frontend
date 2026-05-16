import { FaShieldAlt, FaFileContract, FaMoneyBillWave } from 'react-icons/fa';
import { RevealContainer, RevealItem } from './MotionReveal';

export const PrivacyPolicy = () => {
  return (
    <div className="layout-container" style={{ padding: '150px 5% 100px 5%', minHeight: '80vh' }}>
      <RevealContainer>
        <RevealItem>
          <div className="ultra-glass-box" style={{ padding: '50px 60px', textAlign: 'left' }}>
            <div className="location-pill" style={{ background: 'rgba(5, 150, 105, 0.1)', color: '#059669', border: 'none', marginBottom: '20px' }}>
              <FaShieldAlt style={{ marginRight: '8px' }} /> PRIVACY & SECURITY
            </div>
            <h1 className="section-title" style={{ textAlign: 'left', fontSize: '3rem', marginBottom: '40px' }}>
              Privacy <span className="hero-highlight">Policy</span>
            </h1>
            
            <div className="legal-content">
              <h3>1. Information We Collect</h3>
              <p>We collect information you provide directly to us when applying for courses, subscribing to newsletters, or contacting our support. This includes your name, email address, phone number, resume data, and any other details you choose to provide.</p>
              
              <h3>2. How We Use Your Information</h3>
              <p>We use the collected information to deliver our training services, process certificates, communicate with you about schedules, review job applications, and improve our curriculum based on user feedback.</p>
              
              <h3>3. Information Sharing</h3>
              <p>Sharma Soft Skills strictly protects your data. We do not sell, trade, or rent your personal identification information to others. Data may only be shared with trusted third-party service providers who assist us in operating our website or conducting our business, so long as those parties agree to keep this information confidential.</p>

              <h3>4. Data Security</h3>
              <p>We adopt appropriate data collection, storage, and processing practices and security measures to protect against unauthorized access, alteration, disclosure, or destruction of your personal information stored on our site.</p>
              
              <h3>5. Contact Us</h3>
              <p>If you have any questions about this Privacy Policy, the practices of this site, or your dealings with this site, please contact us at <strong>sharmasoftskills@gmail.com</strong>.</p>
            </div>
          </div>
        </RevealItem>
      </RevealContainer>
    </div>
  );
};

export const TermsConditions = () => {
  return (
    <div className="layout-container" style={{ padding: '150px 5% 100px 5%', minHeight: '80vh' }}>
      <RevealContainer>
        <RevealItem>
          <div className="ultra-glass-box" style={{ padding: '50px 60px', textAlign: 'left' }}>
            <div className="location-pill" style={{ background: 'rgba(217, 119, 6, 0.1)', color: '#d97706', border: 'none', marginBottom: '20px' }}>
              <FaFileContract style={{ marginRight: '8px' }} /> LEGAL AGREEMENT
            </div>
            <h1 className="section-title" style={{ textAlign: 'left', fontSize: '3rem', marginBottom: '40px' }}>
              Terms & <span className="hero-highlight">Conditions</span>
            </h1>
            
            <div className="legal-content">
              <h3>1. Acceptance of Terms</h3>
              <p>By accessing and using the Sharma Soft Skills website and enrolling in our programs, you accept and agree to be bound by the terms and provision of this agreement.</p>
              
              <h3>2. Course Enrollment and Attendance</h3>
              <p>Students must maintain a minimum attendance of 75% to be eligible for the final evaluation and certification. Sharma Soft Skills reserves the right to modify course schedules with prior notice to enrolled students.</p>
              
              <h3>3. Intellectual Property</h3>
              <p>All content included on this site, such as text, graphics, logos, images, curriculum structures, and video clips, is the property of Sharma Soft Skills and is protected by international copyright laws.</p>

              <h3>4. Certification Issuance</h3>
              <p>Certificates of Completion are awarded solely at the discretion of the institute upon successful completion of the required assessments. Fraudulent use or unauthorized replication of our certificates is strictly prohibited and subject to legal action.</p>
              
              <h3>5. Modifications to Terms</h3>
              <p>We reserve the right to revise these terms at any time. By continuing to use this site after revisions are published, you agree to be bound by the updated terms.</p>
            </div>
          </div>
        </RevealItem>
      </RevealContainer>
    </div>
  );
};

export const RefundPolicy = () => {
  return (
    <div className="layout-container" style={{ padding: '150px 5% 100px 5%', minHeight: '80vh' }}>
      <RevealContainer>
        <RevealItem>
          <div className="ultra-glass-box" style={{ padding: '50px 60px', textAlign: 'left' }}>
            <div className="location-pill" style={{ background: 'rgba(220, 38, 38, 0.1)', color: '#dc2626', border: 'none', marginBottom: '20px' }}>
              <FaMoneyBillWave style={{ marginRight: '8px' }} /> BILLING & REFUNDS
            </div>
            <h1 className="section-title" style={{ textAlign: 'left', fontSize: '3rem', marginBottom: '40px' }}>
              Refund <span className="hero-highlight">Policy</span>
            </h1>
            
            <div className="legal-content">
              <h3>1. General Refund Eligibility</h3>
              <p>At Sharma Soft Skills, we strive to ensure absolute satisfaction with our training programs. Refund requests are only considered if submitted within the first 3 days of the course commencement date. After this period, no refunds will be processed under any circumstances.</p>
              
              <h3>2. Registration & Seat Booking Fees</h3>
              <p>Any initial booking fees or token advance amounts paid to secure a seat in a batch are strictly non-refundable. These fees cover administrative overheads and block a seat that could have been offered to another candidate.</p>
              
              <h3>3. Dropouts and Non-Attendance</h3>
              <p>If a student chooses to discontinue the program on their own accord, or fails to attend the classes after enrolling, no refund of the paid fees will be provided. However, the student may request a batch transfer (subject to availability and management approval).</p>

              <h3>4. Course Cancellation by the Institute</h3>
              <p>In the rare event that Sharma Soft Skills cancels a scheduled batch or course entirely, enrolled students will be offered a choice between a free transfer to the next available batch or a 100% full refund of the fees paid.</p>
              
              <h3>5. How to Request a Refund</h3>
              <p>Eligible refund requests must be submitted in writing to <strong>info@sharmasoftskills.com</strong>. Approved refunds will be processed and credited back to the original source of payment within 7 to 10 business days.</p>
            </div>
          </div>
        </RevealItem>
      </RevealContainer>
    </div>
  );
};