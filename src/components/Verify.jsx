import { useState } from 'react';
import { RevealContainer, RevealItem } from './MotionReveal';
import { FaCertificate, FaShieldAlt, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

const BASE_URL = import.meta.env.DEV ? "http://localhost:8000" : "https://sharma-backend-9a5y.onrender.com";

export default function Verify() {
  const [verifyCode, setVerifyCode] = useState('');
  const [verifyResult, setVerifyResult] = useState(null);

  const handleVerify = async () => {
    if (!verifyCode.trim()) return;
    try {
      const response = await fetch(`${BASE_URL}/api/certificates/verify/${verifyCode.trim()}`);
      if (response.ok) {
        const data = await response.json();
        setVerifyResult({ status: 'success', data });
      } else {
        setVerifyResult({ status: 'error' });
      }
    } catch (error) {
      setVerifyResult({ status: 'error' });
    }
  };

  return (
    <section className="certification-section" style={{ padding: '150px 5% 100px 5%', minHeight: '100vh' }}>
      <div className="layout-container">
        <RevealContainer>
          <RevealItem>
            <div className="ultra-glass-box certification-banner">
              <div className="cert-content">
                <div className="location-pill" style={{ background: 'rgba(217, 119, 6, 0.1)', color: '#d97706', border: 'none', marginBottom: '15px' }}>
                  <FaCertificate style={{ marginRight: '6px' }}/> CREDENTIAL
                </div>
                <h2 className="section-title" style={{ textAlign: 'left', fontSize: '2.5rem', marginBottom: '15px' }}>
                  Soft Skills Training Certification
                </h2>
                <p className="hero-subtitle" style={{ textAlign: 'left', maxWidth: '100%', margin: '0 0 25px 0', color: '#444' }}>
                  Students who successfully complete the course with a minimum <strong style={{ color: '#d97706' }}>75% attendance</strong> and pass the final evaluation will be awarded a globally verifiable <strong style={{ color: '#000' }}>Certificate of Completion</strong>.
                </p>
              </div>

              <div className="cert-verification">
                <div className="verify-box">
                  <h4 style={{ margin: '0 0 15px 0', fontSize: '1.2rem', fontWeight: 800 }}>Verify a Certificate</h4>
                  <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: '20px', lineHeight: 1.5 }}>
                    Employers can verify authenticity by entering the unique 10-character code.
                  </p>
                  
                  <div className="verify-input-group">
                    <FaShieldAlt className="verify-icon" />
                    <input 
                      type="text" 
                      placeholder="Enter Unique Code" 
                      value={verifyCode}
                      onChange={(e) => setVerifyCode(e.target.value)}
                      className="verify-input"
                    />
                    <button onClick={handleVerify} className="verify-btn">Verify</button>
                  </div>

                  {verifyResult && (
                    <div className={`verify-result ${verifyResult.status}`}>
                      {verifyResult.status === 'success' ? (
                        <>
                          <div className="verify-header success">
                            <FaCheckCircle style={{fontSize: '1.2rem'}} /> CERTIFICATE VERIFIED
                          </div>
                          <div className="verify-details">
                            <div className="verify-data-row"><span className="verify-data-label">Name</span><span className="verify-data-value">{verifyResult.data.student_name}</span></div>
                            <div className="verify-data-row"><span className="verify-data-label">Course</span><span className="verify-data-value">{verifyResult.data.course}</span></div>
                            <div className="verify-data-row"><span className="verify-data-label">Marks</span><span className="verify-data-value">{verifyResult.data.marks}</span></div>
                            <div className="verify-data-row" style={{borderBottom: 'none'}}><span className="verify-data-label">Validity</span><span className="verify-data-value">{verifyResult.data.validity}</span></div>
                          </div>
                        </>
                      ) : (
                        <div className="verify-header error"><FaTimesCircle style={{fontSize: '1.2rem'}} /> INVALID CODE</div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </RevealItem>
        </RevealContainer>
      </div>
    </section>
  );
}