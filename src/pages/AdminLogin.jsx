import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../firebaseConfig'; 
import { FaLock, FaShieldAlt, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';

export default function AdminLogin() {
  const navigate = useNavigate();

  const ADMIN_EMAIL = "mylavaramnagasaei@gmail.com"; 

  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, ADMIN_EMAIL, password);
      navigate('/admin-dashboard'); 
    } catch (err) {
      console.error(err);
      setError(`System Error: ${err.message}`); 
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    if (!ADMIN_EMAIL) return;
    setError('');
    setMessage('');
    setLoading(true);

    try {
      await sendPasswordResetEmail(auth, ADMIN_EMAIL);
      setMessage(`A password reset link has been sent to ${ADMIN_EMAIL}`);
    } catch (err) {
      console.error(err);
      setError(`System Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>
        {`
          .light-admin-wrapper {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background: transparent; /* Lets your global mesh-background show through */
            position: relative;
            padding: 20px;
            font-family: 'Inter', sans-serif;
          }

          .light-glass-card {
            background: rgba(255, 255, 255, 0.7);
            backdrop-filter: blur(24px);
            -webkit-backdrop-filter: blur(24px);
            border: 1px solid rgba(255, 255, 255, 1);
            border-radius: 24px;
            padding: 50px 40px;
            width: 100%;
            max-width: 420px;
            box-shadow: 0 20px 40px rgba(0,0,0,0.08);
            position: relative;
            z-index: 1;
            text-align: center;
            animation: formFadeIn 0.5s ease-out forwards;
          }

          @keyframes formFadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .admin-icon-circle {
            width: 70px;
            height: 70px;
            background: linear-gradient(135deg, #d97706 0%, #fbbf24 100%);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 2rem;
            color: #ffffff;
            margin: 0 auto 25px auto;
            box-shadow: 0 10px 20px rgba(217, 119, 6, 0.2);
          }

          .admin-title {
            color: #0f172a;
            font-size: 2.2rem;
            font-weight: 800;
            margin: 0 0 8px 0;
            letter-spacing: -0.03em;
          }

          .admin-subtitle {
            color: #64748b;
            font-size: 0.95rem;
            font-weight: 500;
            margin: 0 0 35px 0;
          }

          .input-group {
            margin-bottom: 25px;
            position: relative;
          }

          .input-icon {
            position: absolute;
            left: 20px;
            top: 50%;
            transform: translateY(-50%);
            color: #94a3b8;
            font-size: 1.1rem;
            z-index: 2;
          }

          .glass-input-light {
            width: 100%;
            background: rgba(255, 255, 255, 0.8);
            border: 1px solid rgba(255, 255, 255, 1);
            border-radius: 16px;
            padding: 18px 18px 18px 55px;
            color: #0f172a;
            font-size: 1.05rem;
            font-weight: 600;
            transition: all 0.3s ease;
            box-sizing: border-box;
            outline: none;
            box-shadow: inset 0 2px 4px rgba(0,0,0,0.02);
          }

          .glass-input-light:focus {
            border-color: #d97706;
            background: #ffffff;
            box-shadow: 0 0 0 4px rgba(217, 119, 6, 0.1);
          }

          .glass-input-light::placeholder {
            color: #94a3b8;
          }

          .error-message {
            background: rgba(239, 68, 68, 0.1);
            border: 1px solid rgba(239, 68, 68, 0.2);
            color: #ef4444;
            padding: 12px;
            border-radius: 12px;
            font-size: 0.9rem;
            font-weight: 600;
            margin-bottom: 20px;
          }

          .success-message {
            background: rgba(16, 185, 129, 0.1);
            border: 1px solid rgba(16, 185, 129, 0.2);
            color: #059669;
            padding: 12px;
            border-radius: 12px;
            font-size: 0.9rem;
            font-weight: 600;
            margin-bottom: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
          }

          .login-btn-premium {
            width: 100%;
            background: linear-gradient(135deg, #d97706 0%, #fbbf24 100%);
            color: #ffffff;
            border: none;
            border-radius: 16px;
            padding: 18px;
            font-size: 1.1rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 10px 20px rgba(217, 119, 6, 0.2);
            margin-bottom: 20px;
          }

          .login-btn-premium:hover {
            transform: translateY(-2px);
            box-shadow: 0 15px 30px rgba(217, 119, 6, 0.3);
          }

          .forgot-password-link {
            color: #64748b;
            font-size: 0.95rem;
            font-weight: 600;
            cursor: pointer;
            transition: color 0.2s;
            background: none;
            border: none;
            padding: 0;
          }

          .forgot-password-link:hover {
            color: #d97706;
            text-decoration: underline;
          }

          .back-home {
            position: absolute;
            top: 30px;
            left: 30px;
            color: #64748b;
            font-weight: 600;
            font-size: 0.95rem;
            text-decoration: none;
            display: flex;
            align-items: center;
            gap: 8px;
            z-index: 10;
            background: none;
            border: none;
            cursor: pointer;
            transition: color 0.2s;
          }
          
          .back-home:hover {
            color: #0f172a;
          }
        `}
      </style>

      <div className="light-admin-wrapper">
        <button onClick={() => navigate('/')} className="back-home"><FaArrowLeft /> Back to Website</button>
        
        <div className="light-glass-card">
          <div className="admin-icon-circle">
            <FaShieldAlt />
          </div>
          <h2 className="admin-title">System Access</h2>
          <p className="admin-subtitle">Secure authentication required.</p>

          {error && <div className="error-message">{error}</div>}
          {message && <div className="success-message"><FaCheckCircle /> {message}</div>}

          <form onSubmit={handleLogin}>
            <div className="input-group">
              <FaLock className="input-icon" />
              <input 
                type="password" 
                className="glass-input-light" 
                placeholder="Enter Admin Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="login-btn-premium" disabled={loading}>
              {loading ? 'Authenticating...' : 'Authorize Access'}
            </button>
          </form>

          <button 
            type="button" 
            className="forgot-password-link" 
            onClick={handleResetPassword}
            disabled={loading}
          >
            Forgot Password?
          </button>
        </div>
      </div>
    </>
  );
}