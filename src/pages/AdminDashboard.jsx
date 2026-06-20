import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db, storage } from '../firebaseConfig'; // <-- Added storage
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'; // <-- Added storage tools
import { FaSignOutAlt, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [activeTab, setActiveTab] = useState('Testimonials');
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // --- SECURITY CHECK ---
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoadingAuth(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/admin-login');
  };

  // --- FORM STATES ---
  const [testimonialForm, setTestimonialForm] = useState({ name: '', role: '', stars: '5', quote: '' });
  const [imageFile, setImageFile] = useState(null);
  const [videoFile, setVideoFile] = useState(null);

  const [programForm, setProgramForm] = useState({ title: '', status: 'Active', features: '' });
  const [moduleForm, setModuleForm] = useState({ name: '', duration: '', cost: '', seats: '', description: '' });
  const [certForm, setCertForm] = useState({ studentName: '', course: '', marks: '', validity: '' });
  const [updateForm, setUpdateForm] = useState({ message: '' });

  // --- 1. SPECIAL TESTIMONIAL SUBMIT HANDLER (Media Uploads) ---
  const handleTestimonialSubmit = async (e) => {
    e.preventDefault();
    if (!imageFile) {
      setStatus({ type: 'error', message: 'Student Image is mandatory!' });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: 'loading', message: 'Uploading media securely to Google Cloud...' });

    try {
      // A. Upload Image (Mandatory)
      const imageRef = ref(storage, `testimonials/images/${Date.now()}_${imageFile.name}`);
      await uploadBytes(imageRef, imageFile);
      const imageUrl = await getDownloadURL(imageRef);

      // B. Upload Video (Optional)
      let videoUrl = "";
      if (videoFile) {
        const videoRef = ref(storage, `testimonials/videos/${Date.now()}_${videoFile.name}`);
        await uploadBytes(videoRef, videoFile);
        videoUrl = await getDownloadURL(videoRef);
      }

      // C. Save everything to Database
      await addDoc(collection(db, 'success_stories'), {
        name: testimonialForm.name,
        role: testimonialForm.role,
        stars: Number(testimonialForm.stars),
        quote: testimonialForm.quote,
        imageUrl: imageUrl,
        videoUrl: videoUrl,
        createdAt: serverTimestamp()
      });

      setStatus({ type: 'success', message: 'Testimonial live on website!' });
      
      // Reset Form
      setTestimonialForm({ name: '', role: '', stars: '5', quote: '' });
      setImageFile(null);
      setVideoFile(null);
      document.getElementById('img-upload').value = '';
      document.getElementById('vid-upload').value = '';
      
      setTimeout(() => setStatus({ type: '', message: '' }), 4000);
    } catch (error) {
      console.error(error);
      setStatus({ type: 'error', message: `Upload Error: ${error.message}` });
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- GENERIC SUBMIT HANDLER (For text-only forms) ---
  const handleAction = async (e, collectionName, data, resetFormFn, defaultState) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: 'loading', message: 'Saving securely...' });
    try {
      await addDoc(collection(db, collectionName), { ...data, createdAt: serverTimestamp() });
      setStatus({ type: 'success', message: 'Successfully published!' });
      resetFormFn(defaultState);
      setTimeout(() => setStatus({ type: '', message: '' }), 4000);
    } catch (error) {
      setStatus({ type: 'error', message: `Error: ${error.message}` });
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- TAB RENDERERS ---
  const renderTestimonials = () => (
    <form onSubmit={handleTestimonialSubmit} className="form-anim">
      <div className="form-row">
        <input type="text" placeholder="Student Name" className="glass-input-light" required 
          value={testimonialForm.name} onChange={e => setTestimonialForm({...testimonialForm, name: e.target.value})} />
        <input type="text" placeholder="Role (e.g. TCS Employee)" className="glass-input-light" required 
          value={testimonialForm.role} onChange={e => setTestimonialForm({...testimonialForm, role: e.target.value})} />
      </div>
      
      <div className="form-row">
        <select className="glass-input-light" value={testimonialForm.stars} onChange={e => setTestimonialForm({...testimonialForm, stars: e.target.value})}>
          <option value="5">5 Stars ⭐⭐⭐⭐⭐</option>
          <option value="4">4 Stars ⭐⭐⭐⭐</option>
          <option value="3">3 Stars ⭐⭐⭐</option>
        </select>
      </div>

      {/* NEW MEDIA UPLOAD SECTION */}
      <div className="form-row">
        <div className="media-upload-box">
          <label className="upload-label">📸 Student Image <span style={{color: '#d97706'}}>(Mandatory)</span></label>
          <input type="file" id="img-upload" accept="image/*" required className="file-input-clean"
            onChange={e => setImageFile(e.target.files[0])} />
        </div>
        <div className="media-upload-box">
          <label className="upload-label">🎥 Video Feedback <span style={{color: '#64748b'}}>(Optional)</span></label>
          <input type="file" id="vid-upload" accept="video/*" className="file-input-clean"
            onChange={e => setVideoFile(e.target.files[0])} />
        </div>
      </div>

      <textarea placeholder="Paste mandatory testimonial feedback here..." className="glass-input-light textarea" required 
        value={testimonialForm.quote} onChange={e => setTestimonialForm({...testimonialForm, quote: e.target.value})}></textarea>
      
      <button type="submit" className="glass-btn-submit" disabled={isSubmitting}>
        {isSubmitting ? 'Uploading to Cloud...' : 'Publish Testimonial'}
      </button>
    </form>
  );

  const renderPrograms = () => (
    <form onSubmit={(e) => handleAction(e, 'programs', programForm, setProgramForm, { title: '', status: 'Active', features: '' })} className="form-anim">
      <div className="form-row">
        <input type="text" placeholder="Program Title" className="glass-input-light" required style={{flex: 2}}
          value={programForm.title} onChange={e => setProgramForm({...programForm, title: e.target.value})} />
        <select className="glass-input-light" style={{flex: 1}} value={programForm.status} onChange={e => setProgramForm({...programForm, status: e.target.value})}>
          <option value="Active">Active</option>
          <option value="Draft">Draft</option>
          <option value="Archived">Archived</option>
        </select>
      </div>
      <textarea placeholder="Enter program features (separated by a new line)..." className="glass-input-light textarea" required 
        value={programForm.features} onChange={e => setProgramForm({...programForm, features: e.target.value})}></textarea>
      <button type="submit" className="glass-btn-submit" disabled={isSubmitting}>Launch Program</button>
    </form>
  );

  const renderModules = () => (
    <form onSubmit={(e) => handleAction(e, 'modules', moduleForm, setModuleForm, { name: '', duration: '', cost: '', seats: '', description: '' })} className="form-anim">
      <input type="text" placeholder="Module Name" className="glass-input-light full-width" required 
        value={moduleForm.name} onChange={e => setModuleForm({...moduleForm, name: e.target.value})} />
      <div className="form-row">
        <input type="text" placeholder="Duration (e.g. 12 Weeks)" className="glass-input-light" required 
          value={moduleForm.duration} onChange={e => setModuleForm({...moduleForm, duration: e.target.value})} />
        <input type="text" placeholder="Cost" className="glass-input-light" required 
          value={moduleForm.cost} onChange={e => setModuleForm({...moduleForm, cost: e.target.value})} />
        <input type="text" placeholder="Seats Available" className="glass-input-light" required 
          value={moduleForm.seats} onChange={e => setModuleForm({...moduleForm, seats: e.target.value})} />
      </div>
      <textarea placeholder="Detailed description of the module..." className="glass-input-light textarea" required 
        value={moduleForm.description} onChange={e => setModuleForm({...moduleForm, description: e.target.value})}></textarea>
      <button type="submit" className="glass-btn-submit" disabled={isSubmitting}>Deploy Module</button>
    </form>
  );

  const renderCertificates = () => (
    <form onSubmit={(e) => handleAction(e, 'certificates', certForm, setCertForm, { studentName: '', course: '', marks: '', validity: '' })} className="form-anim">
      <input type="text" placeholder="Student Full Name" className="glass-input-light full-width" required 
        value={certForm.studentName} onChange={e => setCertForm({...certForm, studentName: e.target.value})} />
      <select className="glass-input-light full-width" required value={certForm.course} onChange={e => setCertForm({...certForm, course: e.target.value})}>
        <option value="" disabled>Select Course</option>
        <option value="Corporate Communication">Corporate Communication</option>
        <option value="Leadership Foundations">Leadership Foundations</option>
        <option value="Interview Mastery">Interview Mastery</option>
      </select>
      <div className="form-row">
        <input type="text" placeholder="Marks Secured (e.g. 95%)" className="glass-input-light" required 
          value={certForm.marks} onChange={e => setCertForm({...certForm, marks: e.target.value})} />
        <input type="text" placeholder="Validity (e.g. Lifetime)" className="glass-input-light" required 
          value={certForm.validity} onChange={e => setCertForm({...certForm, validity: e.target.value})} />
      </div>
      <button type="submit" className="glass-btn-submit" disabled={isSubmitting}>Generate Certificate</button>
    </form>
  );

  const renderUpdates = () => (
    <form onSubmit={(e) => handleAction(e, 'announcements', updateForm, setUpdateForm, { message: '' })} className="form-anim">
      <input type="text" placeholder="Scrolling Update Message (e.g. 🚀 New Batch starting!)" className="glass-input-light full-width" required 
        value={updateForm.message} onChange={e => setUpdateForm({...updateForm, message: e.target.value})} />
      <button type="submit" className="glass-btn-submit" disabled={isSubmitting}>Push to Live Scroll</button>
    </form>
  );

  if (loadingAuth) return <div style={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#d97706', fontSize: '1.2rem', fontWeight: 'bold' }}>Authenticating System...</div>;
  
  if (!user) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', color: '#111' }}>
        <h2>Access Denied</h2>
        <button onClick={() => navigate('/admin-login')} className="glass-btn-submit" style={{width: 'auto'}}>Go to Login</button>
      </div>
    );
  }

  return (
    <>
      <style>
        {`
          .dashboard-outer-wrapper {
            padding: 140px 5% 80px 5%;
            min-height: 100vh;
            background: transparent;
            color: #0f172a;
            font-family: 'Inter', sans-serif;
            display: flex;
            justify-content: center;
          }

          .admin-glass-panel {
            background: rgba(255, 255, 255, 0.7);
            backdrop-filter: blur(24px);
            -webkit-backdrop-filter: blur(24px);
            border: 1px solid rgba(255, 255, 255, 1);
            border-radius: 24px;
            padding: 50px;
            width: 100%;
            max-width: 900px;
            box-shadow: 0 25px 50px rgba(0,0,0,0.08);
            position: relative;
            z-index: 2;
          }

          .admin-header-flex {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 40px;
            border-bottom: 1px solid rgba(0,0,0,0.05);
            padding-bottom: 20px;
          }

          .admin-title-text {
            font-size: 2.5rem;
            font-weight: 900;
            color: #0f172a;
            margin: 0;
            letter-spacing: -0.03em;
          }

          .hero-highlight {
            background: linear-gradient(135deg, #d97706 0%, #fbbf24 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }

          .logout-btn-glass {
            background: rgba(239, 68, 68, 0.1);
            color: #ef4444;
            border: 1px solid rgba(239, 68, 68, 0.2);
            padding: 10px 20px;
            border-radius: 12px;
            cursor: pointer;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 8px;
            transition: all 0.3s ease;
          }

          .logout-btn-glass:hover {
            background: rgba(239, 68, 68, 0.2);
            transform: translateY(-2px);
          }

          .glass-tabs {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
            margin-bottom: 40px;
          }

          .glass-tab {
            padding: 12px 24px;
            border-radius: 50px;
            font-size: 0.95rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            background: rgba(255,255,255,0.5);
            border: 1px solid rgba(255,255,255,0.8);
            color: #64748b;
          }

          .glass-tab.active {
            background: linear-gradient(135deg, #d97706 0%, #fbbf24 100%);
            color: white;
            border-color: transparent;
            box-shadow: 0 10px 20px rgba(217, 119, 6, 0.2);
          }

          .glass-tab:hover:not(.active) {
            background: rgba(255,255,255,0.8);
            color: #0f172a;
          }

          .form-anim {
            animation: fadeInTop 0.4s ease-out forwards;
          }

          @keyframes fadeInTop {
            from { opacity: 0; transform: translateY(15px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .form-row {
            display: flex;
            gap: 20px;
            margin-bottom: 20px;
          }

          .glass-input-light {
            background: rgba(255, 255, 255, 0.8);
            border: 1px solid rgba(255, 255, 255, 1);
            border-radius: 14px;
            padding: 18px;
            color: #0f172a;
            font-size: 1rem;
            font-weight: 500;
            width: 100%;
            box-sizing: border-box;
            transition: all 0.3s;
            outline: none;
            box-shadow: inset 0 2px 4px rgba(0,0,0,0.02);
          }

          .glass-input-light:focus {
            border-color: #d97706;
            background: #ffffff;
            box-shadow: 0 0 0 3px rgba(217,119,6,0.1);
          }

          /* MEDIA UPLOAD STYLES */
          .media-upload-box {
            flex: 1;
            background: rgba(255, 255, 255, 0.8);
            border: 1px dashed rgba(0, 0, 0, 0.2);
            border-radius: 14px;
            padding: 15px;
            display: flex;
            flex-direction: column;
            gap: 8px;
          }

          .upload-label {
            font-size: 0.9rem;
            font-weight: 700;
            color: #0f172a;
          }

          .file-input-clean {
            font-size: 0.85rem;
            color: #64748b;
          }
          
          .file-input-clean::file-selector-button {
            background: #f1f5f9;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            padding: 8px 12px;
            color: #0f172a;
            font-weight: 600;
            cursor: pointer;
            margin-right: 10px;
            transition: all 0.2s;
          }
          
          .file-input-clean::file-selector-button:hover {
            background: #e2e8f0;
          }

          .textarea {
            min-height: 160px;
            resize: vertical;
            margin-bottom: 30px;
          }

          .glass-btn-submit {
            background: linear-gradient(135deg, #d97706 0%, #fbbf24 100%);
            color: white;
            border: none;
            border-radius: 14px;
            padding: 18px 32px;
            font-size: 1.1rem;
            font-weight: 800;
            cursor: pointer;
            width: 100%;
            transition: all 0.3s ease;
            box-shadow: 0 10px 20px rgba(217, 119, 6, 0.2);
          }

          .glass-btn-submit:hover:not(:disabled) {
            transform: translateY(-3px);
            box-shadow: 0 15px 30px rgba(217, 119, 6, 0.3);
          }

          .glass-btn-submit:disabled {
            opacity: 0.7;
            cursor: not-allowed;
          }

          .status-banner {
            margin-bottom: 25px;
            padding: 16px 20px;
            border-radius: 12px;
            font-weight: 600;
            font-size: 0.95rem;
            display: flex;
            align-items: center;
            gap: 10px;
            animation: fadeInTop 0.3s ease;
          }
          .status-loading { background: rgba(59, 130, 246, 0.1); color: #2563eb; border: 1px solid rgba(59, 130, 246, 0.2); }
          .status-success { background: rgba(16, 185, 129, 0.1); color: #059669; border: 1px solid rgba(16, 185, 129, 0.2); }
          .status-error { background: rgba(239, 68, 68, 0.1); color: #dc2626; border: 1px solid rgba(239, 68, 68, 0.2); }

          @media (max-width: 768px) {
            .form-row { flex-direction: column; gap: 20px; }
            .admin-title-text { font-size: 2rem; }
            .admin-glass-panel { padding: 30px 20px; }
          }
        `}
      </style>

      <div className="dashboard-outer-wrapper">
        <div className="admin-glass-panel">
          <div className="admin-header-flex">
            <h1 className="admin-title-text">Command <span className="hero-highlight">Center</span></h1>
            <button className="logout-btn-glass" onClick={handleLogout}>
              <FaSignOutAlt /> Terminate
            </button>
          </div>

          <div className="glass-tabs">
            {['Testimonials', 'Programs', 'Modules', 'Certificates', 'Updates'].map(tab => (
              <button 
                key={tab}
                className={`glass-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {status.message && (
            <div className={`status-banner status-${status.type}`}>
              {status.type === 'success' && <FaCheckCircle />}
              {status.type === 'error' && <FaExclamationCircle />}
              {status.message}
            </div>
          )}

          <div className="form-section">
            {activeTab === 'Testimonials' && renderTestimonials()}
            {activeTab === 'Programs' && renderPrograms()}
            {activeTab === 'Modules' && renderModules()}
            {activeTab === 'Certificates' && renderCertificates()}
            {activeTab === 'Updates' && renderUpdates()}
          </div>
        </div>
      </div>
    </>
  );
}