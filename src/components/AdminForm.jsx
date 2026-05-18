import { useState, useEffect } from 'react';
import '../styles/global.css';

// --- THE MASTER URL SWITCH ---
const BASE_URL = import.meta.env.DEV ? "http://localhost:8000" : "https://sharma-backend-9a5y.onrender.com";

export default function AdminForm() {
  const [activeTab, setActiveTab] = useState('testimonials');
  const [toast, setToast] = useState(null);

  const [courses, setCourses] = useState([]);
  const [editingCourseId, setEditingCourseId] = useState(null);
  const [courseForm, setCourseForm] = useState({ name: '', duration: '', cost: '', contents: '', seats: '' });

  const [certificates, setCertificates] = useState([]);
  const [certForm, setCertForm] = useState({ student_name: '', course: '', marks: '', validity: 'Lifetime' });

  const [programs, setPrograms] = useState([]);
  const [editingProgId, setEditingProgId] = useState(null);
  const [progForm, setProgForm] = useState({ title: '', icon: 'FaStar', features: '' });

  const [testimonials, setTestimonials] = useState([]);
  const [editingTestId, setEditingTestId] = useState(null);
  const [testForm, setTestForm] = useState({ name: '', role: '', content: '', rating: '5', image_url: '' });

  const triggerToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 3000); };
  
  const [announcements, setAnnouncements] = useState([]);
  const [annForm, setAnnForm] = useState({ message: '' });

  const fetchData = async () => {
    // FIX: Swapped hardcoded localhost with dynamic BASE_URL
    setCourses(await (await fetch(`${BASE_URL}/api/courses`)).json());
    setCertificates(await (await fetch(`${BASE_URL}/api/certificates`)).json());
    setPrograms(await (await fetch(`${BASE_URL}/api/programs`)).json());
    setTestimonials(await (await fetch(`${BASE_URL}/api/testimonials`)).json());
    setAnnouncements(await (await fetch(`${BASE_URL}/api/announcements`)).json());
  };

  useEffect(() => { fetchData(); }, []);

  // --- CRUD HANDLERS ---
  const handleCourseSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...courseForm, seats: parseInt(courseForm.seats) || 0 };
    if (editingCourseId) {
      await fetch(`${BASE_URL}/api/courses/${editingCourseId}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      triggerToast("🔄 Module updated!"); setEditingCourseId(null);
    } else {
      await fetch(`${BASE_URL}/api/courses`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      triggerToast("✨ Module added!");
    }
    setCourseForm({ name: '', duration: '', cost: '', contents: '', seats: '' }); fetchData();
  };

  const handleProgSubmit = async (e) => {
    e.preventDefault();
    if (editingProgId) {
      await fetch(`${BASE_URL}/api/programs/${editingProgId}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(progForm) });
      triggerToast("🔄 Program updated!"); setEditingProgId(null);
    } else {
      await fetch(`${BASE_URL}/api/programs`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(progForm) });
      triggerToast("✨ Program added!");
    }
    setProgForm({ title: '', icon: 'FaStar', features: '' }); fetchData();
  };

  const handleTestSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...testForm, rating: parseInt(testForm.rating) || 5, image_url: testForm.image_url || `https://ui-avatars.com/api/?name=${testForm.name.replace(' ', '+')}&background=d97706&color=fff` };
    if (editingTestId) {
      await fetch(`${BASE_URL}/api/testimonials/${editingTestId}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      triggerToast("🔄 Testimonial updated!"); setEditingTestId(null);
    } else {
      await fetch(`${BASE_URL}/api/testimonials`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      triggerToast("✨ Testimonial added!");
    }
    setTestForm({ name: '', role: '', content: '', rating: '5', image_url: '' }); fetchData();
  };

  const handleCertSubmit = async (e) => {
    e.preventDefault();
    const newCode = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'.split('').sort(()=>0.5-Math.random()).join('').slice(0,10);
    await fetch(`${BASE_URL}/api/certificates`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...certForm, cert_code: newCode }) });
    triggerToast(`🎓 Certificate Issued! Code: ${newCode}`);
    setCertForm({ student_name: '', course: '', marks: '', validity: 'Lifetime' }); fetchData();
  };

  const handleAnnSubmit = async (e) => {
    e.preventDefault();
    await fetch(`${BASE_URL}/api/announcements`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(annForm) });
    triggerToast("✨ Announcement added!");
    setAnnForm({ message: '' }); fetchData();
  };

  const deleteItem = async (type, id) => {
    await fetch(`${BASE_URL}/api/${type}/${id}`, { method: 'DELETE' });
    triggerToast(`🗑️ Removed.`); fetchData();
  };

  const inputStyle = { padding: '14px 18px', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.1)', background: 'rgba(255,255,255,0.9)', fontFamily: 'inherit', fontSize: '0.95rem', fontWeight: '500', width: '100%', outline: 'none', color: '#111111' };

  return (
    <div className="layout-container" style={{ padding: '100px 5%' }}>
      {toast && <div className="glass-toast">{toast}</div>}

      <div className="ultra-glass-box" style={{ maxWidth: '800px', margin: '0 auto', display: 'block', padding: '45px' }}>
        <h2 className="section-title" style={{ textAlign: 'left', fontSize: '2.5rem', margin: '0 0 20px 0' }}>Admin Dashboard</h2>
        
        <div style={{ display: 'flex', gap: '10px', marginBottom: '40px', flexWrap: 'wrap' }}>
          <button onClick={() => setActiveTab('testimonials')} className={activeTab === 'testimonials' ? 'btn-maang-primary' : 'btn-maang-secondary'}>Manage Testimonials</button>
          <button onClick={() => setActiveTab('programs')} className={activeTab === 'programs' ? 'btn-maang-primary' : 'btn-maang-secondary'}>Manage Programs</button>
          <button onClick={() => setActiveTab('courses')} className={activeTab === 'courses' ? 'btn-maang-primary' : 'btn-maang-secondary'}>Manage Modules</button>
          <button onClick={() => setActiveTab('certificates')} className={activeTab === 'certificates' ? 'btn-maang-primary' : 'btn-maang-secondary'}>Issue Certificates</button>
          <button onClick={() => setActiveTab('announcements')} className={activeTab === 'announcements' ? 'btn-maang-primary' : 'btn-maang-secondary'}>Manage Updates</button>
        </div>

        {/* --- TESTIMONIALS TAB --- */}
        {activeTab === 'testimonials' && (
          <div>
            <form onSubmit={handleTestSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '50px' }}>
              <div style={{ display: 'flex', gap: '15px' }}>
                <input type="text" placeholder="Student Name" value={testForm.name} onChange={(e) => setTestForm({...testForm, name: e.target.value})} required style={{...inputStyle, flex: 1}} />
                <input type="text" placeholder="Role (e.g. TCS Employee)" value={testForm.role} onChange={(e) => setTestForm({...testForm, role: e.target.value})} required style={{...inputStyle, flex: 1}} />
              </div>
              <div style={{ display: 'flex', gap: '15px' }}>
                <select value={testForm.rating} onChange={(e) => setTestForm({...testForm, rating: e.target.value})} required style={{...inputStyle, flex: 1}}>
                  <option value="5">5 Stars ⭐⭐⭐⭐⭐</option>
                  <option value="4">4 Stars ⭐⭐⭐⭐</option>
                  <option value="3">3 Stars ⭐⭐⭐</option>
                </select>
                <input type="text" placeholder="Image URL (Leave blank for auto-avatar)" value={testForm.image_url} onChange={(e) => setTestForm({...testForm, image_url: e.target.value})} style={{...inputStyle, flex: 2}} />
              </div>
              <textarea placeholder="Testimonial Quote..." value={testForm.content} onChange={(e) => setTestForm({...testForm, content: e.target.value})} required style={{...inputStyle, minHeight: '100px'}} />
              <button type="submit" className="btn-maang-primary" style={{ alignSelf: 'flex-start' }}>{editingTestId ? 'Update Testimonial' : 'Save Testimonial'}</button>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {testimonials.map((t) => (
                <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.85)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(0,0,0,0.06)' }}>
                  <div><strong style={{ fontSize: '1.1rem', color: '#000' }}>{t.name}</strong> <span style={{fontSize: '0.8rem', color: '#666'}}>({t.role})</span><p style={{fontSize:'0.85rem', margin: '5px 0 0 0', color: '#444'}}>"{t.content}"</p></div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={() => { setEditingTestId(t.id); setTestForm(t); }} className="btn-maang-secondary" style={{ padding: '8px 16px' }}>Edit</button>
                    <button onClick={() => deleteItem('testimonials', t.id)} style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '30px', cursor: 'pointer' }}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- PROGRAMS TAB --- */}
        {activeTab === 'programs' && (
          <div>
            <form onSubmit={handleProgSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '50px' }}>
              <div style={{ display: 'flex', gap: '15px' }}>
                <input type="text" placeholder="Program Title" value={progForm.title} onChange={(e) => setProgForm({...progForm, title: e.target.value})} required style={{...inputStyle, flex: 2}} />
                <select value={progForm.icon} onChange={(e) => setProgForm({...progForm, icon: e.target.value})} required style={{...inputStyle, flex: 1}}>
                  <option value="FaMicrophone">Microphone</option><option value="FaChalkboardTeacher">Teacher</option><option value="FaUserTie">Tie / Professional</option><option value="FaFileAlt">Document</option><option value="FaChartLine">Chart</option><option value="FaStar">Star</option>
                </select>
              </div>
              <textarea placeholder="Enter features separated by a new line..." value={progForm.features} onChange={(e) => setProgForm({...progForm, features: e.target.value})} required style={{...inputStyle, minHeight: '120px'}} />
              <button type="submit" className="btn-maang-primary" style={{ alignSelf: 'flex-start' }}>{editingProgId ? 'Update Program' : 'Save Program'}</button>
            </form>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {programs.map((p) => (
                <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.85)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(0,0,0,0.06)' }}>
                  <div><strong style={{ fontSize: '1.1rem', color: '#000' }}>{p.title}</strong></div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={() => { setEditingProgId(p.id); setProgForm(p); }} className="btn-maang-secondary" style={{ padding: '8px 16px' }}>Edit</button>
                    <button onClick={() => deleteItem('programs', p.id)} style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '30px', cursor: 'pointer' }}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- COURSES TAB --- */}
        {activeTab === 'courses' && (
          <div>
            <form onSubmit={handleCourseSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '50px' }}>
              <input type="text" placeholder="Module Name" value={courseForm.name} onChange={(e) => setCourseForm({...courseForm, name: e.target.value})} required style={inputStyle} />
              <div style={{ display: 'flex', gap: '15px' }}>
                <input type="text" placeholder="Duration" value={courseForm.duration} onChange={(e) => setCourseForm({...courseForm, duration: e.target.value})} required style={{...inputStyle, flex: 1}} />
                <input type="text" placeholder="Cost" value={courseForm.cost} onChange={(e) => setCourseForm({...courseForm, cost: e.target.value})} required style={{...inputStyle, flex: 1}} />
                <input type="number" placeholder="Seats" value={courseForm.seats} onChange={(e) => setCourseForm({...courseForm, seats: e.target.value})} required style={{...inputStyle, flex: 1}} />
              </div>
              <textarea placeholder="Description..." value={courseForm.contents} onChange={(e) => setCourseForm({...courseForm, contents: e.target.value})} required style={{...inputStyle, minHeight: '100px'}} />
              <button type="submit" className="btn-maang-primary" style={{ alignSelf: 'flex-start' }}>{editingCourseId ? 'Update Module' : 'Save Module'}</button>
            </form>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {courses.map((c) => (
                <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.85)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(0,0,0,0.06)' }}>
                  <div><strong style={{ fontSize: '1.1rem', color: '#000' }}>{c.name}</strong></div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={() => { setEditingCourseId(c.id); setCourseForm(c); }} className="btn-maang-secondary" style={{ padding: '8px 16px' }}>Edit</button>
                    <button onClick={() => deleteItem('courses', c.id)} style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '30px', cursor: 'pointer' }}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- CERTIFICATES TAB --- */}
        {activeTab === 'certificates' && (
          <div>
            <form onSubmit={handleCertSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '50px' }}>
              <input type="text" placeholder="Student Full Name" value={certForm.student_name} onChange={(e) => setCertForm({...certForm, student_name: e.target.value})} required style={inputStyle} />
              <select value={certForm.course} onChange={(e) => setCertForm({...certForm, course: e.target.value})} required style={inputStyle}>
                <option value="" disabled>Select Course</option>
                {courses.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                <option value="Full Masterclass Program">Full Masterclass Program</option>
              </select>
              <div style={{ display: 'flex', gap: '15px' }}>
                <input type="text" placeholder="Marks Secured" value={certForm.marks} onChange={(e) => setCertForm({...certForm, marks: e.target.value})} required style={{...inputStyle, flex: 1}} />
                <input type="text" placeholder="Validity" value={certForm.validity} onChange={(e) => setCertForm({...certForm, validity: e.target.value})} required style={{...inputStyle, flex: 1}} />
              </div>
              <button type="submit" className="btn-maang-primary" style={{ alignSelf: 'flex-start' }}>Issue Certificate</button>
            </form>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {certificates.map((cert) => (
                <div key={cert.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.85)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(0,0,0,0.06)' }}>
                  <div><strong style={{ fontSize: '1.1rem', color: '#000' }}>{cert.student_name}</strong><p style={{ margin: 0, fontSize: '0.85rem', color: '#d97706', fontWeight: 800 }}>Code: {cert.cert_code}</p></div>
                  <button onClick={() => deleteItem('certificates', cert.id)} style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '30px', cursor: 'pointer' }}>Revoke</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- ANNOUNCEMENTS TAB --- */}
        {activeTab === 'announcements' && (
          <div>
            <form onSubmit={handleAnnSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '50px' }}>
              <input type="text" placeholder="Scrolling Update Message (e.g. 🚀 New Batch starting!)" value={annForm.message} onChange={(e) => setAnnForm({message: e.target.value})} required style={inputStyle} />
              <button type="submit" className="btn-maang-primary" style={{ alignSelf: 'flex-start' }}>Add to Scroll</button>
            </form>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {announcements.map((a) => (
                <div key={a.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.85)', padding: '15px 20px', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.06)' }}>
                  <p style={{ margin: 0, fontWeight: 600 }}>{a.message}</p>
                  <button onClick={() => deleteItem('announcements', a.id)} style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '30px', cursor: 'pointer' }}>Delete</button>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}