import React from 'react';
import { FaShieldAlt } from 'react-icons/fa';

export default function HomeCertification() {
  return (
    <>
      <style>
        {`
          .cert-section {
            padding: 100px 5%;
            max-width: 1200px;
            margin: 0 auto;
            font-family: 'Inter', sans-serif;
          }

          /* --- NEW SECTION HEADER STYLES --- */
          .cert-top-header {
            text-align: center;
            margin-bottom: 60px; /* Creates perfect breathing room above the widget */
          }

          .cert-header-pill {
            display: inline-block;
            background: rgba(217, 119, 6, 0.08);
            border: 1px solid rgba(217, 119, 6, 0.2);
            color: #d97706;
            padding: 8px 20px;
            border-radius: 50px;
            font-size: 0.85rem;
            font-weight: 700;
            letter-spacing: 1.5px;
            margin-bottom: 24px;
            text-transform: uppercase;
          }

          .cert-main-title {
            font-size: 3.5rem;
            font-weight: 900;
            color: #0f172a;
            line-height: 1.1;
            margin-bottom: 20px;
            letter-spacing: -0.04em;
          }

          .cert-main-subtitle {
            font-size: 1.15rem;
            color: #64748b;
            max-width: 650px;
            margin: 0 auto;
            line-height: 1.6;
            font-weight: 400;
          }

          .cert-highlight {
            background: linear-gradient(135deg, #d97706 0%, #fbbf24 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }

          /* --- EXISTING WIDGET STYLES --- */
          .cert-container {
            background: rgba(255, 255, 255, 0.6);
            backdrop-filter: blur(24px);
            -webkit-backdrop-filter: blur(24px);
            border: 1px solid rgba(255, 255, 255, 0.9);
            border-radius: 32px;
            padding: 60px;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 60px;
            align-items: center;
            box-shadow: 0 20px 40px -10px rgba(0,0,0,0.05);
          }

          .cert-left {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
          }

          .credential-pill {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            background: rgba(217, 119, 6, 0.1);
            color: #d97706;
            padding: 6px 16px;
            border-radius: 50px;
            font-size: 0.75rem;
            font-weight: 800;
            letter-spacing: 1.5px;
            text-transform: uppercase;
            margin-bottom: 20px;
          }

          .credential-dot {
            width: 6px;
            height: 6px;
            background: #d97706;
            border-radius: 50%;
          }

          .cert-title {
            font-size: 2.5rem;
            font-weight: 900;
            color: #0f172a;
            line-height: 1.2;
            margin: 0 0 20px 0;
            letter-spacing: -0.03em;
          }

          .cert-desc {
            font-size: 0.95rem;
            color: #475569;
            line-height: 1.6;
            margin: 0 0 30px 0;
            font-weight: 500;
          }

          .cert-desc strong {
            color: #0f172a;
            font-weight: 800;
          }

          .btn-whatsapp {
            background: #0f172a;
            color: #ffffff;
            padding: 14px 30px;
            border-radius: 50px;
            font-size: 0.95rem;
            font-weight: 600;
            border: none;
            cursor: pointer;
            transition: all 0.3s;
          }

          .btn-whatsapp:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 20px rgba(15, 23, 42, 0.2);
            background: #1e293b;
          }

          .verify-box {
            background: #ffffff;
            border-radius: 24px;
            padding: 40px;
            box-shadow: 0 25px 50px -12px rgba(0,0,0,0.08);
            border: 1px solid rgba(241, 245, 249, 1);
            text-align: center;
          }

          .verify-title {
            font-size: 1.4rem;
            font-weight: 800;
            color: #0f172a;
            margin: 0 0 15px 0;
          }

          .verify-desc {
            font-size: 0.85rem;
            color: #64748b;
            line-height: 1.6;
            margin: 0 0 30px 0;
          }

          .verify-input-group {
            display: flex;
            align-items: center;
            background: #f8fafc; 
            border: 1px solid #e2e8f0;
            border-radius: 50px;
            padding: 6px 6px 6px 20px;
            transition: all 0.3s;
          }

          .verify-input-group:focus-within {
            border-color: #d97706;
            box-shadow: 0 0 0 3px rgba(217, 119, 6, 0.1);
            background: #ffffff;
          }

          .shield-icon {
            color: #94a3b8;
            font-size: 1.1rem;
          }

          .verify-input {
            flex: 1;
            background: transparent;
            border: none;
            padding: 10px 15px;
            font-size: 0.95rem;
            color: #0f172a;
            outline: none;
            width: 100%;
          }

          .verify-input::placeholder {
            color: #94a3b8;
            font-weight: 500;
          }

          .btn-verify {
            background: #0f172a;
            color: #ffffff;
            padding: 12px 28px;
            border-radius: 50px;
            font-size: 0.9rem;
            font-weight: 600;
            border: none;
            cursor: pointer;
            transition: all 0.3s;
          }

          .btn-verify:hover {
            background: #d97706; 
          }

          /* Responsive Rules */
          @media (max-width: 900px) {
            .cert-container {
              grid-template-columns: 1fr;
              gap: 40px;
              padding: 40px 30px;
            }
            .cert-main-title { font-size: 2.8rem; }
            .cert-title { font-size: 2.2rem; }
            .verify-box { padding: 30px 20px; }
          }

          @media (max-width: 500px) {
            .cert-main-title { font-size: 2.2rem; }
            .verify-input-group {
              flex-direction: column;
              border-radius: 20px;
              padding: 15px;
              gap: 15px;
            }
            .btn-verify { width: 100%; }
          }
        `}
      </style>

      <div className="cert-section">
        
        {/* --- THE NEW SECTION HEADER --- */}
        <div className="cert-top-header">
          <div className="cert-header-pill">GLOBAL RECOGNITION</div>
          <h2 className="cert-main-title">
            Validate Your Expertise.<br />
            <span className="cert-highlight">Prove Your Value.</span>
          </h2>
          <p className="cert-main-subtitle">
            Our training goes beyond skill-building; it provides you with verifiable credentials recognized by top-tier MNCs and corporate leaders.
          </p>
        </div>

        {/* --- THE EXISTING WIDGET CONTAINER --- */}
        <div className="cert-container">
          
          <div className="cert-left">
            <div className="credential-pill">
              <div className="credential-dot"></div>
              CREDENTIAL
            </div>
            <h2 className="cert-title">Soft Skills Training Certification</h2>
            <p className="cert-desc">
              Students who successfully complete the course with a minimum <strong>75% attendance</strong> and pass the final evaluation will be awarded a globally verifiable <strong>Certificate of Completion</strong> by Sharma Soft Skills. Recognized by top corporate and academic institutions across Bangalore.
            </p>
            <button className="btn-whatsapp">Enquire on WhatsApp</button>
          </div>

          <div className="cert-right">
            <div className="verify-box">
              <h3 className="verify-title">Verify a Certificate</h3>
              <p className="verify-desc">
                Employers and institutions can verify the authenticity of a certificate by entering the unique 10-character code found on the physical or digital copy.
              </p>
              
              <div className="verify-input-group">
                <FaShieldAlt className="shield-icon" />
                <input type="text" className="verify-input" placeholder="Enter Unique Code" />
                <button className="btn-verify">Verify</button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}