import { useEffect, useState } from 'react';
import AnimatedCounter from './components/AnimatedCounter';
import { RevealContainer, RevealItem } from './components/MotionReveal';
import { 
  FaWhatsapp, FaFacebookF, FaInstagram, FaYoutube, FaPhoneAlt, FaEnvelope, 
  FaLinkedinIn, FaTwitter, FaBriefcase, FaHeart, FaTrophy, FaUsers, 
  FaUserGraduate, FaRegClock, FaMapMarkerAlt, FaVideo, FaCalendarAlt, 
  FaCertificate, FaStar, FaShieldAlt, FaCheckCircle, FaTimesCircle,
  FaMicrophone, FaChalkboardTeacher, FaUserTie, FaFileAlt, FaChartLine,
  FaBuilding, FaLightbulb, FaUserCheck, FaComments, FaHandHoldingHeart, FaCity, FaUserShield,
  FaQuoteLeft, FaRegStar, FaChevronDown, FaGlobe, FaTimes, FaCloudUploadAlt
} from 'react-icons/fa';
import { FaThreads } from 'react-icons/fa6';
import './styles/global.css';
import { PrivacyPolicy, TermsConditions, RefundPolicy } from './components/LegalPages';
import AdminForm from './components/AdminForm';

// --- THE MASTER URL SWITCH ---
// Automatically uses Localhost during development, and Render during live production.
const BASE_URL = import.meta.env.DEV ? "http://localhost:8000" : "https://sharma-backend-9a5y.onrender.com";

function App() {
  const [courses, setCourses] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  // --- FAQ STATE & DATA ---
  const [openFaq, setOpenFaq] = useState(null);
  const toggleFaq = (index) => setOpenFaq(openFaq === index ? null : index);
  // --- ADMIN AUTH STATE ---
  const [authModalView, setAuthModalView] = useState(null); // 'LOGIN', 'FORGOT', 'RESET', or null
  const [authForm, setAuthForm] = useState({ password: '', code: '', newPassword: '' });
  const [authError, setAuthError] = useState('');
  // --- CAREERS MODAL STATE ---
  const [isCareersModalOpen, setIsCareersModalOpen] = useState(false);
  const [careersSuccess, setCareersSuccess] = useState(false);
  const [resumeFileName, setResumeFileName] = useState("");
  const [announcements, setAnnouncements] = useState([]);

// --- GLOBAL COUNTRY CODES DATA (ALPHABETICAL) ---
const countryCodes = [
  { name: "Afghanistan", code: "+93", flag: "🇦🇫" },
  { name: "Albania", code: "+355", flag: "🇦🇱" },
  { name: "Algeria", code: "+213", flag: "🇩🇿" },
  { name: "Andorra", code: "+376", flag: "🇦🇩" },
  { name: "Angola", code: "+244", flag: "🇦🇴" },
  { name: "Antigua and Barbuda", code: "+1-268", flag: "🇦🇬" },
  { name: "Argentina", code: "+54", flag: "🇦🇷" },
  { name: "Armenia", code: "+374", flag: "🇦🇲" },
  { name: "Australia", code: "+61", flag: "🇦🇺" },
  { name: "Austria", code: "+43", flag: "🇦🇹" },
  { name: "Azerbaijan", code: "+994", flag: "🇦🇿" },
  { name: "Bahamas", code: "+1-242", flag: "🇧🇸" },
  { name: "Bahrain", code: "+973", flag: "🇧🇭" },
  { name: "Bangladesh", code: "+880", flag: "🇧🇩" },
  { name: "Barbados", code: "+1-246", flag: "🇧🇧" },
  { name: "Belarus", code: "+375", flag: "🇧🇾" },
  { name: "Belgium", code: "+32", flag: "🇧🇪" },
  { name: "Belize", code: "+501", flag: "🇧🇿" },
  { name: "Benin", code: "+229", flag: "🇧🇯" },
  { name: "Bhutan", code: "+975", flag: "🇧🇹" },
  { name: "Bolivia", code: "+591", flag: "🇧🇴" },
  { name: "Bosnia and Herzegovina", code: "+387", flag: "🇧🇦" },
  { name: "Botswana", code: "+267", flag: "🇧🇼" },
  { name: "Brazil", code: "+55", flag: "🇧🇷" },
  { name: "Brunei", code: "+673", flag: "🇧🇳" },
  { name: "Bulgaria", code: "+359", flag: "🇧🇬" },
  { name: "Burkina Faso", code: "+226", flag: "🇧🇫" },
  { name: "Burundi", code: "+257", flag: "🇧🇮" },
  { name: "Cabo Verde", code: "+238", flag: "🇨🇻" },
  { name: "Cambodia", code: "+855", flag: "🇰🇭" },
  { name: "Cameroon", code: "+237", flag: "🇨🇲" },
  { name: "Canada", code: "+1", flag: "🇨🇦" },
  { name: "Central African Republic", code: "+236", flag: "🇨🇫" },
  { name: "Chad", code: "+235", flag: "🇹🇩" },
  { name: "Chile", code: "+56", flag: "🇨🇱" },
  { name: "China", code: "+86", flag: "🇨🇳" },
  { name: "Colombia", code: "+57", flag: "🇨🇴" },
  { name: "Comoros", code: "+269", flag: "🇰🇲" },
  { name: "Congo", code: "+242", flag: "🇨🇬" },
  { name: "Costa Rica", code: "+506", flag: "🇨🇷" },
  { name: "Croatia", code: "+385", flag: "🇭🇷" },
  { name: "Cuba", code: "+53", flag: "🇨🇺" },
  { name: "Cyprus", code: "+357", flag: "🇨🇾" },
  { name: "Czech Republic", code: "+420", flag: "🇨🇿" },
  { name: "Denmark", code: "+45", flag: "🇩🇰" },
  { name: "Djibouti", code: "+253", flag: "🇩🇯" },
  { name: "Dominica", code: "+1-767", flag: "🇩🇲" },
  { name: "Dominican Republic", code: "+1-809", flag: "🇩🇴" },
  { name: "Ecuador", code: "+593", flag: "🇪🇨" },
  { name: "Egypt", code: "+20", flag: "🇪🇬" },
  { name: "El Salvador", code: "+503", flag: "🇸🇻" },
  { name: "Equatorial Guinea", code: "+240", flag: "🇬🇶" },
  { name: "Eritrea", code: "+291", flag: "🇪🇷" },
  { name: "Estonia", code: "+372", flag: "🇪🇪" },
  { name: "Eswatini", code: "+268", flag: "🇸🇿" },
  { name: "Ethiopia", code: "+251", flag: "🇪🇹" },
  { name: "Fiji", code: "+679", flag: "🇫🇯" },
  { name: "Finland", code: "+358", flag: "🇫🇮" },
  { name: "France", code: "+33", flag: "🇫🇷" },
  { name: "Gabon", code: "+241", flag: "🇬🇦" },
  { name: "Gambia", code: "+220", flag: "🇬🇲" },
  { name: "Georgia", code: "+995", flag: "🇬🇪" },
  { name: "Germany", code: "+49", flag: "🇩🇪" },
  { name: "Ghana", code: "+233", flag: "🇬🇭" },
  { name: "Greece", code: "+30", flag: "🇬🇷" },
  { name: "Grenada", code: "+1-473", flag: "🇬🇩" },
  { name: "Guatemala", code: "+502", flag: "🇬🇹" },
  { name: "Guinea", code: "+224", flag: "🇬🇳" },
  { name: "Guinea-Bissau", code: "+245", flag: "🇬🇼" },
  { name: "Guyana", code: "+592", flag: "🇬🇾" },
  { name: "Haiti", code: "+509", flag: "🇭🇹" },
  { name: "Honduras", code: "+504", flag: "🇭🇳" },
  { name: "Hungary", code: "+36", flag: "🇭🇺" },
  { name: "Iceland", code: "+354", flag: "🇮🇸" },
  { name: "India", code: "+91", flag: "🇮🇳" },
  { name: "Indonesia", code: "+62", flag: "🇮🇩" },
  { name: "Iran", code: "+98", flag: "🇮🇷" },
  { name: "Iraq", code: "+964", flag: "🇮🇶" },
  { name: "Ireland", code: "+353", flag: "🇮🇪" },
  { name: "Israel", code: "+972", flag: "🇮🇱" },
  { name: "Italy", code: "+39", flag: "🇮🇹" },
  { name: "Jamaica", code: "+1-876", flag: "🇯🇲" },
  { name: "Japan", code: "+81", flag: "🇯🇵" },
  { name: "Jordan", code: "+962", flag: "🇯🇴" },
  { name: "Kazakhstan", code: "+7", flag: "🇰🇿" },
  { name: "Kenya", code: "+254", flag: "🇰🇪" },
  { name: "Kiribati", code: "+686", flag: "🇰🇮" },
  { name: "Kuwait", code: "+965", flag: "🇰🇼" },
  { name: "Kyrgyzstan", code: "+996", flag: "🇰🇬" },
  { name: "Laos", code: "+856", flag: "🇱🇦" },
  { name: "Latvia", code: "+371", flag: "🇱🇻" },
  { name: "Lebanon", code: "+961", flag: "🇱🇧" },
  { name: "Lesotho", code: "+266", flag: "🇱🇸" },
  { name: "Liberia", code: "+231", flag: "🇱🇷" },
  { name: "Libya", code: "+218", flag: "🇱🇾" },
  { name: "Liechtenstein", code: "+423", flag: "🇱🇮" },
  { name: "Lithuania", code: "+370", flag: "🇱🇹" },
  { name: "Luxembourg", code: "+352", flag: "🇱🇺" },
  { name: "Madagascar", code: "+261", flag: "🇲🇬" },
  { name: "Malawi", code: "+265", flag: "🇲🇼" },
  { name: "Malaysia", code: "+60", flag: "🇲🇾" },
  { name: "Maldives", code: "+960", flag: "🇲🇻" },
  { name: "Mali", code: "+223", flag: "🇲🇱" },
  { name: "Malta", code: "+356", flag: "🇲🇹" },
  { name: "Marshall Islands", code: "+692", flag: "🇲🇭" },
  { name: "Mauritania", code: "+222", flag: "🇲🇷" },
  { name: "Mauritius", code: "+230", flag: "🇲🇺" },
  { name: "Mexico", code: "+52", flag: "🇲🇽" },
  { name: "Micronesia", code: "+691", flag: "🇫🇲" },
  { name: "Moldova", code: "+373", flag: "🇲🇩" },
  { name: "Monaco", code: "+377", flag: "🇲🇨" },
  { name: "Mongolia", code: "+976", flag: "🇲🇳" },
  { name: "Montenegro", code: "+382", flag: "🇲🇪" },
  { name: "Morocco", code: "+212", flag: "🇲🇦" },
  { name: "Mozambique", code: "+258", flag: "🇲🇿" },
  { name: "Myanmar", code: "+95", flag: "🇲🇲" },
  { name: "Namibia", code: "+264", flag: "🇳🇦" },
  { name: "Nauru", code: "+674", flag: "🇳🇷" },
  { name: "Nepal", code: "+977", flag: "🇳🇵" },
  { name: "Netherlands", code: "+31", flag: "🇳🇱" },
  { name: "New Zealand", code: "+64", flag: "🇳🇿" },
  { name: "Nicaragua", code: "+505", flag: "🇳🇮" },
  { name: "Niger", code: "+227", flag: "🇳🇪" },
  { name: "Nigeria", code: "+234", flag: "🇳🇬" },
  { name: "North Korea", code: "+850", flag: "🇰🇵" },
  { name: "North Macedonia", code: "+389", flag: "🇲🇰" },
  { name: "Norway", code: "+47", flag: "🇳🇴" },
  { name: "Oman", code: "+968", flag: "🇴🇲" },
  { name: "Pakistan", code: "+92", flag: "🇵🇰" },
  { name: "Palau", code: "+680", flag: "🇵🇼" },
  { name: "Palestine", code: "+970", flag: "🇵🇸" },
  { name: "Panama", code: "+507", flag: "🇵🇦" },
  { name: "Papua New Guinea", code: "+675", flag: "🇵🇬" },
  { name: "Paraguay", code: "+595", flag: "🇵🇾" },
  { name: "Peru", code: "+51", flag: "🇵🇪" },
  { name: "Philippines", code: "+63", flag: "🇵🇭" },
  { name: "Poland", code: "+48", flag: "🇵🇱" },
  { name: "Portugal", code: "+351", flag: "🇵🇹" },
  { name: "Qatar", code: "+974", flag: "🇶🇦" },
  { name: "Romania", code: "+40", flag: "🇷🇴" },
  { name: "Russia", code: "+7", flag: "🇷🇺" },
  { name: "Rwanda", code: "+250", flag: "🇷🇼" },
  { name: "Saint Kitts and Nevis", code: "+1-869", flag: "🇰🇳" },
  { name: "Saint Lucia", code: "+1-758", flag: "🇱🇨" },
  { name: "Saint Vincent and the Grenadines", code: "+1-784", flag: "🇻🇨" },
  { name: "Samoa", code: "+685", flag: "🇼🇸" },
  { name: "San Marino", code: "+378", flag: "🇸🇲" },
  { name: "Sao Tome and Principe", code: "+239", flag: "🇸🇹" },
  { name: "Saudi Arabia", code: "+966", flag: "🇸🇦" },
  { name: "Senegal", code: "+221", flag: "🇸🇳" },
  { name: "Serbia", code: "+381", flag: "🇷🇸" },
  { name: "Seychelles", code: "+248", flag: "🇸🇨" },
  { name: "Sierra Leone", code: "+232", flag: "🇸🇱" },
  { name: "Singapore", code: "+65", flag: "🇸🇬" },
  { name: "Slovakia", code: "+421", flag: "🇸🇰" },
  { name: "Slovenia", code: "+386", flag: "🇸🇮" },
  { name: "Solomon Islands", code: "+677", flag: "🇸🇧" },
  { name: "Somalia", code: "+252", flag: "🇸🇴" },
  { name: "South Africa", code: "+27", flag: "🇿🇦" },
  { name: "South Korea", code: "+82", flag: "🇰🇷" },
  { name: "South Sudan", code: "+211", flag: "🇸🇸" },
  { name: "Spain", code: "+34", flag: "🇪🇸" },
  { name: "Sri Lanka", code: "+94", flag: "🇱🇰" },
  { name: "Sudan", code: "+249", flag: "🇸🇩" },
  { name: "Suriname", code: "+597", flag: "🇸🇷" },
  { name: "Sweden", code: "+46", flag: "🇸🇪" },
  { name: "Switzerland", code: "+41", flag: "🇨🇭" },
  { name: "Syria", code: "+963", flag: "🇸🇾" },
  { name: "Taiwan", code: "+886", flag: "🇹🇼" },
  { name: "Tajikistan", code: "+992", flag: "🇹🇯" },
  { name: "Tanzania", code: "+255", flag: "🇹🇿" },
  { name: "Thailand", code: "+66", flag: "🇹🇭" },
  { name: "Togo", code: "+228", flag: "🇹🇬" },
  { name: "Tonga", code: "+676", flag: "🇹🇴" },
  { name: "Trinidad and Tobago", code: "+1-868", flag: "🇹🇹" },
  { name: "Tunisia", code: "+216", flag: "🇹🇳" },
  { name: "Turkey", code: "+90", flag: "🇹🇷" },
  { name: "Turkmenistan", code: "+993", flag: "🇹🇲" },
  { name: "Tuvalu", code: "+688", flag: "🇹🇻" },
  { name: "Uganda", code: "+256", flag: "🇺🇬" },
  { name: "Ukraine", code: "+380", flag: "🇺🇦" },
  { name: "United Arab Emirates", code: "+971", flag: "🇦🇪" },
  { name: "United Kingdom", code: "+44", flag: "🇬🇧" },
  { name: "United States", code: "+1", flag: "🇺🇸" },
  { name: "Uruguay", code: "+598", flag: "🇺🇾" },
  { name: "Uzbekistan", code: "+998", flag: "🇺🇿" },
  { name: "Vanuatu", code: "+678", flag: "🇻🇺" },
  { name: "Vatican City", code: "+379", flag: "🇻🇦" },
  { name: "Venezuela", code: "+58", flag: "🇻🇪" },
  { name: "Vietnam", code: "+84", flag: "🇻🇳" },
  { name: "Yemen", code: "+967", flag: "🇾🇪" },
  { name: "Zambia", code: "+260", flag: "🇿🇲" },
  { name: "Zimbabwe", code: "+263", flag: "🇿🇼" }
];
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type !== "application/pdf") {
        alert("Please upload a PDF file only.");
        e.target.value = ""; // Reset
        setResumeFileName("");
      } else {
        setResumeFileName(file.name);
      }
    }
  };
  
  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    const formData = new FormData();
    formData.append("password", authForm.password);
    
    // FIX 1: POINT TO SPECIFIC ENDPOINT USING BASE_URL
    const res = await fetch(`${BASE_URL}/api/admin/login`, { method: "POST", body: formData });
    if (res.ok) {
      localStorage.setItem("isAdminAuth", "true"); // Save auth token to browser
      window.location.href = "/admin"; // Redirect to dashboard
    } else {
      setAuthError("Incorrect password.");
    }
  };

  const handleForgotPassword = async () => {
    setAuthError('');
    // FIX 2: POINT TO SPECIFIC ENDPOINT USING BASE_URL
    await fetch(`${BASE_URL}/api/admin/forgot-password`, { method: "POST" });
    setAuthModalView('RESET'); // Move to the OTP entry screen
  };

  const handlePasswordReset = async (e) => {
    e.preventDefault();
    setAuthError('');
    const formData = new FormData();
    formData.append("code", authForm.code);
    formData.append("new_password", authForm.newPassword);
    
    // FIX 3: POINT TO SPECIFIC ENDPOINT USING BASE_URL
    const res = await fetch(`${BASE_URL}/api/admin/reset-password`, { method: "POST", body: formData });
    if (res.ok) {
      alert("Password reset successfully! Please login with your new password.");
      setAuthModalView('LOGIN');
      setAuthForm({ password: '', code: '', newPassword: '' });
    } else {
      setAuthError("Invalid or expired reset code.");
    }
  };



  const handleCareersSubmit = async (e) => {
    e.preventDefault();
    
    // Extract the values directly from the form inputs
    const name = e.target[0].value;
    const countryCode = e.target[1].value;
    const phone = e.target[2].value;
    const email = e.target[3].value;
    const fileInput = e.target[4];
    
    if (!fileInput.files[0]) {
      alert("Please select a PDF resume to upload.");
      return;
    }

    // We use FormData because we are sending a physical file along with text
    const formData = new FormData();
    formData.append("name", name);
    formData.append("phone", `${countryCode} ${phone}`);
    formData.append("email", email);
    formData.append("resume", fileInput.files[0]);

    try {
      // FIX 4: POINT TO SPECIFIC ENDPOINT USING BASE_URL
      const response = await fetch(`${BASE_URL}/api/careers/apply`, {
        method: "POST",
        body: formData, // The browser handles the multipart headers automatically
      });

      if (response.ok) {
        // If the server says OK, trigger the success UI!
        setCareersSuccess(true);
      } else {
        alert("Something went wrong. Please check your inputs and try again.");
      }
    } catch (error) {
      console.error("Error submitting application:", error);
      alert("Failed to connect to the server. Is your backend running?");
    }
  };
  const faqs = [
    {
      question: "Is this useful for IT jobs in Bangalore?",
      answer: "Yes! Our training is designed specifically for Bangalore's IT and corporate job market. We focus on communication for IT professionals, interview preparation for MNCs, and skills for companies in Whitefield, Electronic City, and Outer Ring Road. This training is also highly useful for all other professions and industries."
    },
    {
      question: "Do you offer offline classes in Bangalore?",
      answer: "Yes, we offer classroom training at our Bangalore centre: #107, Indulakeview Apartment, 5th Cross, 4th Main, Sapthagiri Nagara, Hoskerehalli, Bangalore – 560085. If you can't attend offline, we offer online soft skills training with the same quality and flexible timings."
    },
    {
      question: "Will this training help me get a job?",
      answer: "We provide interview training, mock sessions, and confidence-building support. Soft Skills maximises the chances of getting a job for any candidate. Our students have successfully placed in MNCs across Bangalore after completing the program. Better communication consistently translates to higher salary opportunities."
    },
    {
      question: "Who is eligible to join this course?",
      answer: "Open to students from Grade 8 onwards, undergraduate and diploma students from all disciplines. Equally beneficial for IT professionals, working professionals, job seekers, freshers, entrepreneurs, and freelancers — anyone who wants to improve their communication and professional skills."
    },
    {
      question: "Is there a free demo class available?",
      answer: "Yes! We offer a FREE Demo Class so you can experience our training before joining. Attend a live session, interact with our expert trainers, and evaluate your current communication level. Contact us on WhatsApp at +91 9886629578 to book your free slot today."
    }
  ];
  // --- VERIFICATION STATE ---
  const [verifyCode, setVerifyCode] = useState('');
  const [verifyResult, setVerifyResult] = useState(null);
  const isAdmin = window.location.search.includes('admin=true');
  const currentPath = window.location.pathname;
  const isHomePage = currentPath === '/' || currentPath === '/index.html';
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        // FIX 5: POINT TO API ENDPOINTS USING BASE_URL
        const [courseRes, progRes, testRes, annRes] = await Promise.all([
          fetch(`${BASE_URL}/api/courses`),
          fetch(`${BASE_URL}/api/programs`),
          fetch(`${BASE_URL}/api/testimonials`),
          fetch(`${BASE_URL}/api/announcements`)
        ]);
        setCourses(await courseRes.json());
        setPrograms(await progRes.json());
        setTestimonials(await testRes.json()); 
        setAnnouncements(await annRes.json()); 
        setIsLoading(false);
      } catch (err) {
        console.error("Database connection failed.", err);
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleVerify = async () => {
    if (!verifyCode.trim()) return;
    try {
      // FIX 6: POINT TO SPECIFIC ENDPOINT USING BASE_URL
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

  // Helper function to map database string to React Icon component
  const renderIcon = (iconName) => {
    switch(iconName) {
      case 'FaMicrophone': return <FaMicrophone />;
      case 'FaChalkboardTeacher': return <FaChalkboardTeacher />;
      case 'FaUserTie': return <FaUserTie />;
      case 'FaFileAlt': return <FaFileAlt />;
      case 'FaChartLine': return <FaChartLine />;
      default: return <FaStar />;
    }
  };

  if (isAdmin) {
    return <div className="app-wrapper mesh-background"><AdminForm /></div>;
  }

  return (
    <div className="app-wrapper mesh-background">
      
      {/* --- UNIFIED APPLE GLASS NAVBAR --- */}
      <nav className="apple-glass-nav fade-in-down">
        <a href="/" className="nav-logo" style={{ textDecoration: 'none' }}>
          <span className="logo-primary animated-dark-gradient">SHARMA</span><br/>
          <span className="logo-secondary animated-dark-gradient">SOFT SKILLS</span>
        </a>
        
        <div className="nav-actions">
          <a href="tel:+919886629578" className="action-link">
            <FaPhoneAlt className="nav-icon" />
            <span>+91 98866 29578</span>
          </a>
          <a href="mailto:info@sharmasoftskills.com" className="action-link">
            <FaEnvelope className="nav-icon" />
            <span>info@sharmasoftskills.com</span>
          </a>
          
          <span className="text-divider">|</span>
          
          <div className="social-group">
              <a href="#" className="social-link"><FaYoutube /></a>
              <a href="#" className="social-link"><FaThreads /></a>
              <a href="#" className="social-link"><FaTwitter /></a>
              <a href="#" className="social-link"><FaWhatsapp /></a>
              <a href="#" className="social-link"><FaFacebookF /></a>
              <a href="#" className="social-link"><FaInstagram /></a>
              <a href="#" className="social-link"><FaLinkedinIn /></a>
          </div>
        </div>
      </nav>

      {/* --- DESIGN-LOCKED: DYNAMIC NEWS TICKER --- */}
      {announcements.length > 0 && (
        <div className="ticker-wrapper">
        <div className="ticker-track">
          {/* If database has data, show it. If empty/broken, show the TEST message so we know the bar works! */}
          {(announcements.length > 0 
            ? [...announcements, ...announcements, ...announcements, ...announcements] 
            : [
                {message: "🚨 TEST: The bar works! But your database is empty or disconnected."},
                {message: "🚨 TEST: The bar works! But your database is empty or disconnected."},
                {message: "🚨 TEST: The bar works! But your database is empty or disconnected."}
              ]
          ).map((ann, idx) => (
            <span key={idx} className="ticker-item">
              <span className="ticker-dot">•</span> {ann.message}
            </span>
          ))}
        </div>
      </div>
      )}
      
      {/* --- START OF HOMEPAGE CONTENT --- */}
    {isHomePage && (
        <>
      {/* --- ELITE HERO SECTION --- */}
      <header id="home" className="hero-section" style={{ paddingTop: '130px' }}>
        <div className="layout-container">
          <RevealContainer className="hero-text-content">
            
            <RevealItem>
              <h1 className="hero-title">
                Soft Skills Training <br/>
                <span className="hero-highlight">in Bangalore.</span>
              </h1>
            </RevealItem>
            
            <RevealItem>
              <p className="hero-subtitle">
                Builds Confidence. Speak Fluently. Succeed in the World's Competitive Job Market.<br/>
                Join Bangalore's most trusted training institute.
              </p>
            </RevealItem>

            <RevealItem>
              <div className="feature-tags">
                <span className="tag">✔️ 30-Hour Certified Program</span>
                <span className="tag">💻 Offline + Online Classes</span>
                <span className="tag">🎁 Free Demo Available</span>
              </div>
            </RevealItem>

            <RevealItem>
              <div className="hero-actions">
                <a 
                    href="https://wa.me/919886629578?text=Hi%20Sharma%20Soft%20Skills%2C%20I'm%20interested%20in%20your%20training%20programs.%20Can%20you%20please%20share%20more%20information%3F" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{ textDecoration: 'none' }}
>                   <button className="btn-maang-primary">Enquire Now</button>
                </a>
                <a 
                    href="https://wa.me/919886629578?text=Hi%20Sharma%20Soft%20Skills%2C%20I%20would%20like%20to%20download%20the%20course%20brochure.%20Could%20you%20please%20share%20it%20with%20me%3F" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{ textDecoration: 'none' }}
                  >
                    <button className="btn-maang-secondary">Download Brochure</button>
                  </a>
                
                <a 
                  href="https://maps.google.com/?q=Bangalore,Karnataka" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="location-pill interactive-pill" 
                  style={{ margin: 0 }}
                >
                  📍 BANGALORE, KARNATAKA
                </a>
              </div>
            </RevealItem>

            <RevealItem>
              <div className="ultra-glass-box stat-box">
                <div className="stat">
                  <AnimatedCounter target={1000000} suffix="+" delayMs={600} />
                  <p>STUDENTS TRAINED</p>
                </div>
                <div className="stat-divider"></div>
                
                <div className="stat">
                  <AnimatedCounter target={40} suffix="+" delayMs={1100} />
                  <p>YEARS EXPERIENCE</p>
                </div>
                <div className="stat-divider"></div>
                
                <div className="stat">
                  <AnimatedCounter target={30} suffix="h" delayMs={1600} />
                  <p>COURSE DURATION</p>
                </div>
              </div>
            </RevealItem>

          </RevealContainer>
        </div>
      </header>
      
      {/* --- UNIFIED ABOUT SECTION --- */}
      <section className="about-section">
        <div className="layout-container split-layout">
          
          <RevealContainer className="about-content">
            <RevealItem><div className="location-pill">ABOUT THE COURSE</div></RevealItem>
            
            <RevealItem>
              <h2 className="about-title">
                What is Soft <br/>
                <span className="hero-highlight">Skills Training?</span>
              </h2>
            </RevealItem>
            
            <RevealItem>
              <p className="about-subtitle">
                Soft Skills Training focuses on developing the interpersonal and behavioral abilities that define how professionals communicate, collaborate, and adapt within workplace environments. It equips individuals to express ideas effectively, build trust, and navigate diverse teams with confidence and empathy.
              </p>
            </RevealItem>

            <RevealItem>
              <p className="about-subtitle">
                At Sharma Soft Skills, our programs go beyond communication techniques — we nurture emotional intelligence, professionalism, and personal presence through experiential sessions, interactive activities, and real-world scenarios.
              </p>
            </RevealItem>
            
            <RevealItem>
              <div className="about-actions">
                <button className="btn-maang-primary">
                  <span className="shimmer-effect"></span>
                  Book FREE Demo
                </button>
                <a 
                href="https://wa.me/919886629578?text=Hi%20Sharma%20Soft%20Skills%2C%20I%20would%20like%20to%20download%20the%20course%20brochure.%20Could%20you%20please%20share%20it%20with%20me%3F" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ textDecoration: 'none' }}
              >
                <button className="btn-maang-secondary">Download Brochure</button>
              </a>
              </div>
            </RevealItem>
          </RevealContainer>

          <RevealContainer>
            <RevealItem>
              <div className="ultra-glass-box feature-box-override">
                <h3 className="feature-box-title">Why It Matters</h3>
                
                <ul className="feature-list">
                  <li>
                    <div className="feature-icon"><FaBriefcase /></div>
                    <p>Technical skills alone aren't enough — employers demand well-rounded communicators.</p>
                  </li>
                  <li>
                    <div className="feature-icon"><FaHeart /></div>
                    <p>Emotional intelligence and empathy are now core competencies valued globally.</p>
                  </li>
                  <li>
                    <div className="feature-icon"><FaTrophy /></div>
                    <p>85% of career success comes from well-developed soft skills, not just technical knowledge.</p>
                  </li>
                  <li>
                    <div className="feature-icon"><FaUsers /></div>
                    <p>Effective communication reduces workplace conflicts by up to 50%.</p>
                  </li>
                </ul>
              </div>
            </RevealItem>
          </RevealContainer>

        </div>
      </section>

      {/* --- POWER OF SOFT SKILLS SECTION --- */}
      <section className="power-section">
        <div className="layout-container">
          
          <RevealContainer className="centered-header" style={{ marginBottom: '60px' }}>
            <RevealItem>
              <h2 className="section-title">
                The Power of <br/>
                <span className="hero-highlight">Soft Skills</span>
              </h2>
            </RevealItem>
            <RevealItem>
              <p className="hero-subtitle" style={{ maxWidth: '600px' }}>
                In today's competitive job market, discover how these interpersonal and behavioral abilities can transform your professional journey and accelerate your career.
              </p>
            </RevealItem>
          </RevealContainer>

          <RevealContainer className="power-grid">
            <RevealItem>
              <div className="ultra-glass-box power-card glowing-card">
                <div className="power-percent">
                  <AnimatedCounter target={92} suffix="%" delayMs={1200} />
                </div>
                <h4 className="power-card-title">Career Acceleration</h4>
                <p className="power-card-text">Of employers value soft skills as much as technical abilities when hiring.</p>
              </div>
            </RevealItem>

            <RevealItem>
              <div className="ultra-glass-box power-card glowing-card">
                <div className="power-percent">
                  <AnimatedCounter target={50} suffix="%" delayMs={1200} />
                </div>
                <h4 className="power-card-title">Fewer Conflicts</h4>
                <p className="power-card-text">Effective communication reduces workplace conflicts by up to 50%.</p>
              </div>
            </RevealItem>

            <RevealItem>
              <div className="ultra-glass-box power-card glowing-card">
                <div className="power-percent">
                  <AnimatedCounter target={85} suffix="%" delayMs={1200} />
                </div>
                <h4 className="power-card-title">Professional Success</h4>
                <p className="power-card-text">Of career success comes from well-developed soft skills across all sectors.</p>
              </div>
            </RevealItem>

            <RevealItem>
              <div className="ultra-glass-box power-card glowing-card">
                <div className="power-percent">
                  <AnimatedCounter target={40} suffix="%" delayMs={1200} />
                </div>
                <h4 className="power-card-title">Better Decisions</h4>
                <p className="power-card-text">Critical thinking leads to 40% better decision-making at the workplace.</p>
              </div>
            </RevealItem>

            <RevealItem>
              <div className="ultra-glass-box power-card glowing-card">
                <div className="power-percent">
                  <AnimatedCounter target={65} suffix="%" delayMs={1200} />
                </div>
                <h4 className="power-card-title">Higher Satisfaction</h4>
                <p className="power-card-text">Employees with strong soft skills report 65% higher job satisfaction.</p>
              </div>
            </RevealItem>
          </RevealContainer>
        </div>
      </section>
      
      {/* --- COURSE OVERVIEW SECTION --- */}
      <section className="overview-section">
        <div className="layout-container">
          
          <RevealContainer className="centered-header">
            <RevealItem>
              <h2 className="section-title">
                Soft Skills <br/>
                <span className="hero-highlight">Training Overview</span>
              </h2>
            </RevealItem>
            <RevealItem>
              <p className="hero-subtitle" style={{ maxWidth: '600px' }}>
                This comprehensive certificate course is precisely designed to develop essential soft skills to enhance academic performance, employability, and personal growth.
              </p>
            </RevealItem>
          </RevealContainer>

          <RevealContainer className="overview-grid">
            <RevealItem>
              <div className="ultra-glass-box overview-card glowing-card">
                <div className="feature-icon overview-icon"><FaUserGraduate /></div>
                <div className="overview-text-content">
                  <h4 className="power-card-title" style={{ fontSize: '1.3rem', marginBottom: '8px' }}>Eligibility</h4>
                  <p className="power-card-text" style={{ fontSize: '0.9rem' }}>Open to students from Grade 8 onwards, undergraduate and diploma students from all disciplines. No prior experience required.</p>
                </div>
              </div>
            </RevealItem>

            <RevealItem>
              <div className="ultra-glass-box overview-card glowing-card">
                <div className="feature-icon overview-icon"><FaRegClock /></div>
                <div className="overview-text-content">
                  <h4 className="power-card-title" style={{ fontSize: '1.3rem', marginBottom: '8px' }}>Duration</h4>
                  <p className="power-card-text" style={{ fontSize: '0.9rem' }}>Total Duration: <strong>30 Hours</strong> (Theory + Practical). Choose 4 to 12 weeks with flexible weekday or weekend batches.</p>
                </div>
              </div>
            </RevealItem>
          </RevealContainer>

          <RevealContainer className="overview-tags-container">
            <RevealItem><div className="overview-feature-tag"><FaMapMarkerAlt className="tag-icon"/> Classroom - Bangalore</div></RevealItem>
            <RevealItem><div className="overview-feature-tag"><FaVideo className="tag-icon"/> Online Classes</div></RevealItem>
            <RevealItem><div className="overview-feature-tag"><FaCalendarAlt className="tag-icon"/> Weekday & Weekend</div></RevealItem>
            <RevealItem><div className="overview-feature-tag"><FaCertificate className="tag-icon"/> Certificate on Completion</div></RevealItem>
            <RevealItem><div className="overview-feature-tag"><FaStar className="tag-icon"/> FREE Demo Class</div></RevealItem>
          </RevealContainer>

        </div>
      </section>

      {/* --- TRAINING OBJECTIVES SECTION --- */}
      <section className="objectives-section" style={{ paddingBottom: '0' }}>
        <div className="layout-container">
          
          <RevealContainer className="centered-header">
            <RevealItem>
              <h2 className="section-title">
                Soft Skills <br/>
                <span className="hero-highlight">Training Objectives</span>
              </h2>
            </RevealItem>
          </RevealContainer>

          <RevealContainer className="objectives-grid">
            
            <RevealItem>
              <div className="ultra-glass-box objective-card glowing-card">
                <div className="feature-icon objective-number">1</div>
                <p className="objective-text">Improve communication and interpersonal skills for professional success</p>
              </div>
            </RevealItem>

            <RevealItem>
              <div className="ultra-glass-box objective-card glowing-card">
                <div className="feature-icon objective-number">2</div>
                <p className="objective-text">Develop teamwork, leadership, and problem-solving abilities</p>
              </div>
            </RevealItem>

            <RevealItem>
              <div className="ultra-glass-box objective-card glowing-card">
                <div className="feature-icon objective-number">3</div>
                <p className="objective-text">Enhance emotional intelligence and effective stress management</p>
              </div>
            </RevealItem>

            <RevealItem>
              <div className="ultra-glass-box objective-card glowing-card">
                <div className="feature-icon objective-number">4</div>
                <p className="objective-text">Prepare students for professional and real-world career challenges</p>
              </div>
            </RevealItem>

          </RevealContainer>
        </div>
      </section>

      {/* --- ASSESSMENT PATTERN SECTION --- */}
      <section className="assessment-section" style={{ padding: '100px 5%' }}>
        <div className="layout-container">
          
          <RevealContainer className="centered-header">
            <RevealItem>
              <h2 className="section-title">
                Soft Skills Training <br/>
                <span className="hero-highlight">Assessment Pattern</span>
              </h2>
            </RevealItem>
          </RevealContainer>

          <RevealContainer className="assessment-grid">
            <RevealItem>
              <div className="ultra-glass-box assessment-card glowing-card">
                <div className="power-percent">
                  <AnimatedCounter target={20} suffix="%" delayMs={1000} />
                </div>
                <h4 className="assessment-card-title">Attendance</h4>
              </div>
            </RevealItem>

            <RevealItem>
              <div className="ultra-glass-box assessment-card glowing-card">
                <div className="power-percent">
                  <AnimatedCounter target={30} suffix="%" delayMs={1000} />
                </div>
                <h4 className="assessment-card-title">Participation & Activities</h4>
              </div>
            </RevealItem>

            <RevealItem>
              <div className="ultra-glass-box assessment-card glowing-card">
                <div className="power-percent">
                  <AnimatedCounter target={20} suffix="%" delayMs={1000} />
                </div>
                <h4 className="assessment-card-title">Self-Assessment & Worksheets</h4>
              </div>
            </RevealItem>

            <RevealItem>
              <div className="ultra-glass-box assessment-card glowing-card">
                <div className="power-percent">
                  <AnimatedCounter target={30} suffix="%" delayMs={1000} />
                </div>
                <h4 className="assessment-card-title">Final Presentation / Evaluation</h4>
              </div>
            </RevealItem>
          </RevealContainer>

        </div>
      </section>

      {/* --- DYNAMIC TRAINING MODULES SECTION --- */}
      <section className="modules-section" style={{ padding: '0 5% 100px 5%' }}>
        <div className="layout-container">
          <RevealContainer className="centered-header" style={{ marginBottom: '50px' }}>
            <RevealItem>
              <h2 className="section-title">
                Soft Skills <br/><span className="hero-highlight">Training Modules</span>
              </h2>
            </RevealItem>
            <RevealItem>
              <p className="hero-subtitle" style={{ maxWidth: '600px' }}>
                Dynamic modules fetched directly from the database. Click any module to check seat availability and cost.
              </p>
            </RevealItem>
          </RevealContainer>

          {isLoading ? (
            <div style={{ textAlign: 'center', width: '100%', padding: '40px 0' }}>
              <p style={{ color: '#666', fontWeight: 600, fontSize: '1.1rem' }}>Loading modules from database...</p>
            </div>
          ) : courses.length > 0 ? (
            <RevealContainer className="modules-grid">
              {courses.map((course, index) => (
                <RevealItem key={course.id}>
                  <div className="ultra-glass-box module-card glowing-card">
                    <div className="module-card-header">
                      <div className="module-badge">M{index + 1}</div>
                      <div className="duration-pill">⏱ {course.duration}</div>
                    </div>
                    <h4 className="power-card-title" style={{ fontSize: '1.1rem', margin: '15px 0 8px 0' }}>{course.name}</h4>
                    <p className="power-card-text">{course.contents}</p>
                    
                    <div className="module-footer">
                      <span className="course-cost">{course.cost}</span>
                      <span className={`seat-indicator ${course.seats < 10 ? 'low-seats' : ''}`}>
                        {course.seats} Seats Left
                      </span>
                    </div>
                  </div>
                </RevealItem>
              ))}
            </RevealContainer>
          ) : (
            <div style={{ textAlign: 'center', width: '100%', padding: '40px 0' }}>
              <p style={{ color: '#666', fontWeight: 600 }}>No modules available at the moment. Check back later!</p>
            </div>
          )}
          
        </div>
      </section>

      {/* --- DESIGN-LOCKED: CERTIFICATION & VERIFICATION SECTION --- */}
      <section id="verify" className="certification-section" style={{ padding: '0 5% 100px 5%' }}>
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
                    Students who successfully complete the course with a minimum <strong style={{ color: '#d97706' }}>75% attendance</strong> and pass the final evaluation will be awarded a globally verifiable <strong style={{ color: '#000' }}>Certificate of Completion</strong> by Sharma Soft Skills. Recognized by top corporate and academic institutions across Bangalore.
                  </p>
                  <div className="hero-actions" style={{ justifyContent: 'flex-start', margin: 0 }}>
                    <button className="btn-maang-primary">Enquire on WhatsApp</button>
                  </div>
                </div>

                <div className="cert-verification">
                  <div className="verify-box">
                    <h4 style={{ margin: '0 0 15px 0', fontSize: '1.2rem', fontWeight: 800 }}>Verify a Certificate</h4>
                    <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: '20px', lineHeight: 1.5 }}>
                      Employers and institutions can verify the authenticity of a certificate by entering the unique 10-character code found on the physical or digital copy.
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
                              <div className="verify-data-row">
                                <span className="verify-data-label">Name</span>
                                <span className="verify-data-value">{verifyResult.data.student_name}</span>
                              </div>
                              <div className="verify-data-row">
                                <span className="verify-data-label">Course</span>
                                <span className="verify-data-value">{verifyResult.data.course}</span>
                              </div>
                              <div className="verify-data-row">
                                <span className="verify-data-label">Marks</span>
                                <span className="verify-data-value">{verifyResult.data.marks}</span>
                              </div>
                              <div className="verify-data-row" style={{borderBottom: 'none', paddingBottom: 0}}>
                                <span className="verify-data-label">Validity</span>
                                <span className="verify-data-value">{verifyResult.data.validity}</span>
                              </div>
                            </div>
                          </>
                        ) : (
                          <div className="verify-header error">
                            <FaTimesCircle style={{fontSize: '1.2rem'}} /> INVALID CERTIFICATE CODE
                          </div>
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

      {/* --- DESIGN-LOCKED: ABOUT TRAINERS SECTION --- */}
      <section id="trainers" className="trainers-section" style={{ padding: '0 5% 100px 5%' }}>
        <div className="layout-container">
          
          <RevealContainer className="centered-header" style={{ marginBottom: '50px' }}>
            <RevealItem>
              <h2 className="section-title">
                About Soft Skills <span className="hero-highlight">Trainers</span>
              </h2>
            </RevealItem>
            <RevealItem>
              <p className="hero-subtitle" style={{ maxWidth: '700px' }}>
                Learn from industry veterans who bring decades of real-world corporate and academic experience to every session.
              </p>
            </RevealItem>
          </RevealContainer>

          <RevealContainer className="trainers-grid">
            
            {/* Trainer 1: Dr. K. P. Sharma */}
            <RevealItem>
              <div className="ultra-glass-box trainer-card glowing-card">
                <div className="trainer-header">
                  <div className="trainer-avatar">KP</div>
                  <div className="trainer-title-block">
                    <h3 className="trainer-name">Dr. K. P. Sharma</h3>
                    <p className="trainer-role">Founder & Lead Trainer • Professor of English • Motivational Speaker • Author</p>
                  </div>
                </div>
                <div className="trainer-body">
                  <p className="trainer-bio">
                    Dr. K. P. Sharma is a distinguished Professor of English, Soft Skills Trainer, Motivational Speaker, Author, and Founder of Sharma Soft Skills, with more than 40+ years of professional experience in Education, Communication Training, and Personality Development. He has trained more than 1 million+ students and professionals across India.
                  </p>
                  <div className="trainer-stats">
                    <span className="stat-pill amber"><FaUsers className="stat-icon"/> 1 Million+ Students</span>
                    <span className="stat-pill blue"><FaBriefcase className="stat-icon"/> 40+ Years Experience</span>
                  </div>
                </div>
              </div>
            </RevealItem>

            {/* Trainer 2: Kalyani P */}
            <RevealItem>
              <div className="ultra-glass-box trainer-card glowing-card">
                <div className="trainer-header">
                  <div className="trainer-avatar">KP</div>
                  <div className="trainer-title-block">
                    <h3 className="trainer-name">Kalyani P</h3>
                    <p className="trainer-role">Co-Founder • Certified Soft Skills Trainer • HR Professional • MBA Faculty • Corporate Trainer</p>
                  </div>
                </div>
                <div className="trainer-body">
                  <p className="trainer-bio">
                    Kalyani P is a highly experienced Certified Soft Skills Trainer, HR Professional, and MBA Faculty with 18+ years of corporate HR experience at Reliance Industries and Tata Consultancy Services. She has taught MBA students at Bangalore University and JNTU, and was awarded Best Employee for her performance and innovation. She has trained 20,000+ students in colleges.
                  </p>
                  <div className="trainer-stats">
                    <span className="stat-pill amber"><FaUsers className="stat-icon"/> 20,000+ Students</span>
                    <span className="stat-pill blue"><FaBriefcase className="stat-icon"/> 18+ Years Corporate HR</span>
                  </div>
                </div>
              </div>
            </RevealItem>

          </RevealContainer>
        </div>
      </section>

      {/* --- DYNAMIC: OUR PROGRAMS SECTION --- */}
      <section id="programs" className="programs-section" style={{ padding: '0 5% 100px 5%' }}>
        <div className="layout-container">
          <RevealContainer className="centered-header" style={{ marginBottom: '50px' }}>
            <RevealItem>
              <h2 className="section-title">
                Our <span className="hero-highlight">Programs</span>
              </h2>
            </RevealItem>
            <RevealItem>
              <p className="hero-subtitle" style={{ maxWidth: '600px' }}>
                Comprehensive training programs designed for Bangalore's IT and corporate job market.
              </p>
            </RevealItem>
          </RevealContainer>

          <RevealContainer className="programs-grid">
            {isLoading ? (
              <div style={{ textAlign: 'center', width: '100%' }}><p style={{ color: '#666' }}>Loading programs...</p></div>
            ) : programs.length > 0 ? (
              programs.map((prog) => (
                <RevealItem key={prog.id}>
                  <div className="ultra-glass-box program-card glowing-card">
                    <div className="program-icon-box">
                      {renderIcon(prog.icon)}
                    </div>
                    <h3 className="program-title">{prog.title}</h3>
                    <ul className="program-list">
                      {prog.features.split('\n').map((feature, i) => (
                        <li key={i}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                </RevealItem>
              ))
            ) : (
              <div style={{ textAlign: 'center', width: '100%' }}><p style={{ color: '#666' }}>No programs available.</p></div>
            )}
          </RevealContainer>
        </div>
      </section>

      {/* --- NEW DESIGN-LOCKED: TRAINING APPROACH SECTION --- */}
      <section className="approach-section" style={{ padding: '0 5% 100px 5%' }}>
        <div className="layout-container">
          <RevealContainer className="centered-header" style={{ marginBottom: '60px' }}>
            <RevealItem>
              <h2 className="section-title">
                Our Training <span className="hero-highlight">Approach</span>
              </h2>
            </RevealItem>
            <RevealItem>
              <p className="hero-subtitle" style={{ maxWidth: '650px' }}>
                A structured, Bangalore-focused learning model — from basics to career-ready in four powerful phases.
              </p>
            </RevealItem>
          </RevealContainer>

          <RevealContainer className="approach-grid">
            <RevealItem>
              <div className="ultra-glass-box approach-card glowing-card">
                <div className="approach-number">1</div>
                <h4 className="power-card-title">Foundation Phase</h4>
                <p className="power-card-text">Basics of English, communication, and confidence — build a strong base to grow from.</p>
              </div>
            </RevealItem>

            <RevealItem>
              <div className="ultra-glass-box approach-card glowing-card">
                <div className="approach-number">2</div>
                <h4 className="power-card-title">Practical Phase</h4>
                <p className="power-card-text">Daily speaking practice, role plays, and real office scenarios for hands-on learning.</p>
              </div>
            </RevealItem>

            <RevealItem>
              <div className="ultra-glass-box approach-card glowing-card">
                <div className="approach-number">3</div>
                <h4 className="power-card-title">Corporate Readiness</h4>
                <p className="power-card-text">Meetings, presentations, and client communication — real workplace experience.</p>
              </div>
            </RevealItem>

            <RevealItem>
              <div className="ultra-glass-box approach-card glowing-card">
                <div className="approach-number">4</div>
                <h4 className="power-card-title">Career Launch Phase</h4>
                <p className="power-card-text">Interview training tailored specifically for Bangalore companies and MNCs.</p>
              </div>
            </RevealItem>
          </RevealContainer>
        </div>
      </section>
      {/* --- NEW DESIGN-LOCKED: WHY CHOOSE US SECTION --- */}
      <section className="why-choose-section" style={{ padding: '0 5% 100px 5%' }}>
        <div className="layout-container">
          
          <RevealContainer className="centered-header" style={{ marginBottom: '60px' }}>
            <RevealItem>
              <h2 className="section-title">
                Why Choose Sharma Soft Skills <span className="hero-highlight">in Bangalore?</span>
              </h2>
            </RevealItem>
            <RevealItem>
              <p className="hero-subtitle" style={{ maxWidth: '700px' }}>
                We go beyond traditional learning to deliver real transformation for students, professionals, and entrepreneurs.
              </p>
            </RevealItem>
          </RevealContainer>

          <RevealContainer className="why-choose-grid">
            
            {/* Card 1 */}
            <RevealItem>
              <div className="ultra-glass-box why-choose-card glowing-card">
                <div className="why-choose-icon"><FaBuilding /></div>
                <div className="why-choose-content">
                  <h4>Real-World, Practical Learning</h4>
                  <p>Learn skills you can apply immediately — real corporate scenarios, not textbook learning.</p>
                </div>
              </div>
            </RevealItem>

            {/* Card 2 */}
            <RevealItem>
              <div className="ultra-glass-box why-choose-card glowing-card">
                <div className="why-choose-icon"><FaLightbulb /></div>
                <div className="why-choose-content">
                  <h4>Critical Thinking Focus</h4>
                  <p>Develops ability to analyse, solve problems, and make confident decisions under pressure.</p>
                </div>
              </div>
            </RevealItem>

            {/* Card 3 */}
            <RevealItem>
              <div className="ultra-glass-box why-choose-card glowing-card">
                <div className="why-choose-icon"><FaUserCheck /></div>
                <div className="why-choose-content">
                  <h4>Personalised Coaching</h4>
                  <p>Small batches ensure tailored guidance aligned with your individual goals and pace.</p>
                </div>
              </div>
            </RevealItem>

            {/* Card 4 */}
            <RevealItem>
              <div className="ultra-glass-box why-choose-card glowing-card">
                <div className="why-choose-icon"><FaComments /></div>
                <div className="why-choose-content">
                  <h4>Communication Excellence</h4>
                  <p>Master verbal, non-verbal, and interpersonal communication for every professional setting.</p>
                </div>
              </div>
            </RevealItem>

            {/* Card 5 */}
            <RevealItem>
              <div className="ultra-glass-box why-choose-card glowing-card">
                <div className="why-choose-icon"><FaChartLine /></div>
                <div className="why-choose-content">
                  <h4>Career & Business Growth</h4>
                  <p>Whether job, promotion, or business growth — we prepare you for measurable results.</p>
                </div>
              </div>
            </RevealItem>

            {/* Card 6 */}
            <RevealItem>
              <div className="ultra-glass-box why-choose-card glowing-card">
                <div className="why-choose-icon"><FaHandHoldingHeart /></div>
                <div className="why-choose-content">
                  <h4>Ongoing Mentorship & Support</h4>
                  <p>We guide you even after training ends — continuous mentorship from industry experts.</p>
                </div>
              </div>
            </RevealItem>

            {/* Card 7 */}
            <RevealItem>
              <div className="ultra-glass-box why-choose-card glowing-card">
                <div className="why-choose-icon"><FaChalkboardTeacher /></div>
                <div className="why-choose-content">
                  <h4>Interactive Training Methods</h4>
                  <p>Learn through role-plays, activities, and live practice — no boring lectures, ever.</p>
                </div>
              </div>
            </RevealItem>

            {/* Card 8 */}
            <RevealItem>
              <div className="ultra-glass-box why-choose-card glowing-card">
                <div className="why-choose-icon"><FaCity /></div>
                <div className="why-choose-content">
                  <h4>Bangalore-Focused Learning</h4>
                  <p>Designed for Bangalore's fast-paced IT, startup, and service industry environment.</p>
                </div>
              </div>
            </RevealItem>

            {/* Card 9 */}
            <RevealItem>
              <div className="ultra-glass-box why-choose-card glowing-card">
                <div className="why-choose-icon"><FaUserShield /></div>
                <div className="why-choose-content">
                  <h4>Confidence & Personality Development</h4>
                  <p>Build strong self-confidence and a powerful personal presence that stands out.</p>
                </div>
              </div>
            </RevealItem>

          </RevealContainer>
        </div>
      </section>
      {/* --- NEW DESIGN-LOCKED: CAREER BENEFITS SECTION --- */}
      <section className="career-benefits-section" style={{ padding: '0 5% 100px 5%' }}>
        <div className="layout-container">
          
          <RevealContainer className="centered-header" style={{ marginBottom: '60px' }}>
            <RevealItem>
              <h2 className="section-title">
                Career <span className="hero-highlight">Benefits</span>
              </h2>
            </RevealItem>
            <RevealItem>
              <p className="hero-subtitle" style={{ maxWidth: '650px' }}>
                After completing our training, expect transformational outcomes in your professional life.
              </p>
            </RevealItem>
          </RevealContainer>

          <RevealContainer className="benefits-grid">
            
            <RevealItem>
              <div className="ultra-glass-box benefit-card glowing-card">
                <div className="benefit-icon"><FaCheckCircle /></div>
                <p className="benefit-text">Speak confidently in meetings, presentations, and client interactions</p>
              </div>
            </RevealItem>

            <RevealItem>
              <div className="ultra-glass-box benefit-card glowing-card">
                <div className="benefit-icon"><FaCheckCircle /></div>
                <p className="benefit-text">Handle client calls and corporate communications professionally</p>
              </div>
            </RevealItem>

            <RevealItem>
              <div className="ultra-glass-box benefit-card glowing-card">
                <div className="benefit-icon"><FaCheckCircle /></div>
                <p className="benefit-text">Crack interviews in top Bangalore companies, MNCs, and startups</p>
              </div>
            </RevealItem>

            <RevealItem>
              <div className="ultra-glass-box benefit-card glowing-card">
                <div className="benefit-icon"><FaCheckCircle /></div>
                <p className="benefit-text">Grow faster — better communication means higher salary opportunities</p>
              </div>
            </RevealItem>

          </RevealContainer>
        </div>
      </section>
{/* --- NEW DESIGN-LOCKED: STUDENT TESTIMONIALS SECTION --- */}
      <section id="testimonials" className="testimonials-section" style={{ padding: '0 0 100px 0', overflow: 'hidden' }}>
        <div className="layout-container" style={{ padding: '0 5%' }}>
          
          <RevealContainer className="centered-header" style={{ marginBottom: '50px' }}>
            <RevealItem>
              <h2 className="section-title">Student <span className="hero-highlight">Testimonials</span></h2>
            </RevealItem>
            <RevealItem>
              {/* NEW: 2 lines of subtitle text below the heading */}
              <p className="hero-subtitle" style={{ maxWidth: '600px' }}>
                Real stories from professionals and students who transformed their careers.<br/>
                Join thousands of alumni who have mastered the art of communication.
              </p>
            </RevealItem>
          </RevealContainer>
        </div>

        {/* NEW: Infinite Smooth Scroll (Marquee) Wrapper */}
        <div className="marquee-wrapper">
          <div className="marquee-track">
            {/* Duplicating the array 3 times creates the seamless infinite loop */}
            {[...testimonials, ...testimonials, ...testimonials].map((test, idx) => (
              <div key={`${test.id}-${idx}`} className="ultra-glass-box testimonial-card glowing-card">
                <div className="testimonial-header">
                  <FaQuoteLeft className="quote-icon" />
                  <div className="star-rating">
                    {[...Array(5)].map((_, index) => (
                      index < test.rating ? <FaStar key={index} /> : <FaRegStar key={index} />
                    ))}
                  </div>
                </div>
                
                <p className="testimonial-content">"{test.content}"</p>
                
                <div className="testimonial-author">
                  <img src={test.image_url} alt={test.name} />
                  <div className="author-info">
                    <h4>— {test.name}</h4>
                    <span>{test.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* --- NEW DESIGN-LOCKED: FAQ SECTION --- */}
      <section className="faq-section" style={{ padding: '0 5% 100px 5%' }}>
        <div className="layout-container">
          
          <RevealContainer className="centered-header" style={{ marginBottom: '50px' }}>
            <RevealItem>
              <h2 className="section-title">Frequently Asked <span className="hero-highlight">Questions</span></h2>
            </RevealItem>
          </RevealContainer>

          <RevealContainer className="faq-container">
            {faqs.map((faq, index) => (
              <RevealItem key={index}>
                <div 
                  className={`ultra-glass-box faq-item ${openFaq === index ? 'open' : ''}`} 
                  onClick={() => toggleFaq(index)}
                >
                  <div className="faq-header">
                    <h4 className="faq-question">{faq.question}</h4>
                    <div className="faq-icon-wrapper">
                      <FaChevronDown className="faq-icon" />
                    </div>
                  </div>
                  
                  <div className="faq-answer-wrapper">
                    <div className="faq-answer-inner">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealContainer>

        </div>
      </section>
      {/* --- NEW DESIGN-LOCKED: CONTACT US SECTION --- */}
      <section className="contact-section" style={{ padding: '0 5% 100px 5%' }}>
        <div className="layout-container">
          
          <RevealContainer className="centered-header" style={{ marginBottom: '40px' }}>
            <RevealItem>
              <h2 className="section-title">Contact <span className="hero-highlight">Us</span></h2>
            </RevealItem>
            <RevealItem>
              <p className="hero-subtitle" style={{ maxWidth: '600px' }}>
                Reach out for enquiries, demo class bookings, or to download our training brochure.
              </p>
            </RevealItem>
          </RevealContainer>

          <RevealContainer className="contact-grid">
            
            <RevealItem>
              <div className="ultra-glass-box contact-card glowing-card">
                <div className="contact-icon-box"><FaMapMarkerAlt /></div>
                <div className="contact-info">
                  <h4>ADDRESS</h4>
                  <p>#107, Indulakeview Apartment, 5th Cross, 4th Main, Sapthagiri Nagara, Hoskerehalli, Bangalore – 560085</p>
                </div>
              </div>
            </RevealItem>

            <RevealItem>
              <div className="ultra-glass-box contact-card glowing-card">
                <div className="contact-icon-box"><FaPhoneAlt /></div>
                <div className="contact-info">
                  <h4>PHONE / WHATSAPP</h4>
                  <p className="contact-highlight">+91 9886629578</p>
                </div>
              </div>
            </RevealItem>

            <RevealItem>
              <div className="ultra-glass-box contact-card glowing-card">
                <div className="contact-icon-box"><FaEnvelope /></div>
                <div className="contact-info">
                  <h4>EMAIL</h4>
                  <p className="contact-highlight">info@sharmasoftskills.com</p>
                </div>
              </div>
            </RevealItem>

            <RevealItem>
              <div className="ultra-glass-box contact-card glowing-card">
                <div className="contact-icon-box"><FaGlobe /></div>
                <div className="contact-info">
                  <h4>WEBSITE</h4>
                  <p className="contact-highlight">sharmasoftskills.com</p>
                </div>
              </div>
            </RevealItem>

          </RevealContainer>
        </div>
      </section>
  </>
      )}
      {/* --- END OF HOMEPAGE CONTENT --- */}

      {/* --- RENDER LEGAL PAGES --- */}
      {currentPath === '/privacy-policy' && <PrivacyPolicy />}
      {currentPath === '/terms-conditions' && <TermsConditions />}
      {currentPath === '/refund-policy' && <RefundPolicy />}
      {currentPath === '/admin' && (
        localStorage.getItem("isAdminAuth") === "true" 
          ? <AdminForm /> 
          : <div style={{padding:'200px', textAlign:'center', color:'white'}}><h2>Access Denied.</h2><a href="/">Go Home and Login</a></div>
      )}
      {/* --- NEW DESIGN-LOCKED: PREMIUM DARK FOOTER --- */}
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
            <a href="#home">Home</a>
            <a href="#programs">Our Programs</a>
            <a href="#trainers">About Trainers</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#verify">Verify Certificate</a>
          </div>

          <div className="footer-col">
            <h4>Company & Legal</h4>
            <a href="#careers" onClick={(e) => { e.preventDefault(); setIsCareersModalOpen(true); }}>Careers</a>
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/terms-conditions">Terms & Conditions</a>
            <a href="/refund-policy">Refund Policy</a>
            <a href="#admin" onClick={(e) => { e.preventDefault(); setAuthModalView('LOGIN'); }} style={{ color: '#d97706', marginTop: '10px' }}>Admin Login <FaShieldAlt style={{fontSize:'0.8rem'}}/></a>
          </div>

          <div className="footer-col">
            <h4>Find Us On</h4>
            <div className="footer-socials">
              <a href="#" className="social-link"><FaYoutube /></a>
              <a href="#" className="social-link"><FaThreads /></a>
              <a href="#" className="social-link"><FaTwitter /></a>
              <a href="#" className="social-link"><FaWhatsapp /></a>
              <a href="#" className="social-link"><FaFacebookF /></a>
              <a href="#" className="social-link"><FaInstagram /></a>
              <a href="#" className="social-link"><FaLinkedinIn /></a>
            </div>
            <div className="footer-reach-us">
              <h4>Reach Us</h4>
              <p><FaPhoneAlt className="footer-reach-icon"/> +91 9886629578</p>
              <p><FaEnvelope className="footer-reach-icon"/> info@sharmasoftskills.com</p>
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
          {/* Left Side */}
          <p style={{ margin: 0, textAlign: 'left', color: '#888', fontSize: '0.9rem' }}>
            © {new Date().getFullYear()} Sharma Soft Skills.
          </p>
          
          {/* Absolute Center */}
          <p style={{ margin: 0, textAlign: 'center', fontSize: '0.85rem', color: '#888', letterSpacing: '0.5px' }}>
            Designed & Developed by <a href="https://www.mylavaramsai.me/" target="_blank" rel="noopener noreferrer" style={{ color: '#d97706', textDecoration: 'none', fontWeight: '600', transition: 'color 0.2s ease' }}>Mylavaram Naga Sai</a>
          </p>
          
          {/* Right Side */}
          <p style={{ margin: 0, textAlign: 'right', color: '#888', fontSize: '0.9rem' }}>
            All rights reserved.
          </p>
        </div>
      </footer>
      {/* --- NEW DESIGN-LOCKED: CAREERS POPUP MODAL --- */}
      {isCareersModalOpen && (
        <div className="modal-overlay">
          <div className="ultra-glass-box glass-modal popup-anim">
            <button className="modal-close-btn" onClick={() => { setIsCareersModalOpen(false); setCareersSuccess(false); }}>
              <FaTimes />
            </button>

            {!careersSuccess ? (
              <div className="modal-content-wrapper">
                <div className="location-pill" style={{ background: 'rgba(42, 54, 75, 0.1)', color: '#2a364b', border: 'none', marginBottom: '15px', padding: '6px 15px' }}>
                  JOIN THE INSTITUTE
                </div>
                <h2 className="section-title" style={{ fontSize: '2.2rem', textAlign: 'left', marginBottom: '10px' }}>
                  Build Careers <span className="hero-highlight">With Us</span>
                </h2>
                <p className="hero-subtitle" style={{ textAlign: 'left', marginBottom: '30px', fontSize: '0.9rem', maxWidth: '100%' }}>
                  We are always looking for passionate trainers, mentors, and corporate professionals to join Sharma Soft Skills. Share your profile with us below.
                </p>

                <form onSubmit={handleCareersSubmit} className="careers-form">
                  <input type="text" placeholder="Full Name" required className="glass-input" />
                  
                  <div className="phone-input-group">
                    {/* Updated mapping to show Flag + Country Name + Code */}
                    <select className="glass-input custom-select" required defaultValue="+91">
                      {countryCodes.map((country, index) => (
                        <option key={index} value={country.code}>
                          {country.flag} {country.name} ({country.code})
                        </option>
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

                  <button type="submit" className="btn-maang-primary" style={{ width: '100%', marginTop: '10px' }}>
                    Submit Application
                  </button>
                </form>
              </div>
            ) : (
              <div className="success-message-wrapper">
                <div className="success-icon-circle">
                  <FaCheckCircle />
                </div>
                <h3 style={{ fontSize: '1.8rem', fontWeight: 800, margin: '20px 0 10px 0', color: '#111' }}>Application Received!</h3>
                <p style={{ fontSize: '0.95rem', color: '#555', lineHeight: 1.6, textAlign: 'center', marginBottom: '20px' }}>
                  We received your application and our HR team will start reviewing it immediately. We will respond to you as soon as possible, so please stay active on your provided phone number and email address.
                </p>
                <div style={{ background: 'rgba(5, 150, 105, 0.1)', color: '#059669', padding: '10px 20px', borderRadius: '12px', fontSize: '0.85rem', fontWeight: 600, marginBottom: '30px' }}>
                  <FaEnvelope style={{ marginRight: '8px' }}/> An automatic confirmation email has been sent to you.
                </div>
                <button onClick={() => { setIsCareersModalOpen(false); setCareersSuccess(false); }} className="btn-maang-secondary" style={{ width: '100%' }}>
                  Done
                </button>
              </div>
            )}

          </div>
        </div>
      )}
      {/* --- DESIGN-LOCKED: ADMIN AUTH MODAL --- */}
      {authModalView && (
        <div className="modal-overlay">
          <div className="ultra-glass-box glass-modal popup-anim" style={{ maxWidth: '400px', textAlign: 'center' }}>
            <button className="modal-close-btn" onClick={() => setAuthModalView(null)}><FaTimes /></button>
            
            <FaShieldAlt style={{ fontSize: '3rem', color: '#d97706', marginBottom: '15px' }} />
            
            {authModalView === 'LOGIN' && (
              <form onSubmit={handleAdminLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <h2 style={{ margin: '0 0 10px 0', color: '#111' }}>Admin Access</h2>
                {authError && <p style={{ color: '#ef4444', margin: 0, fontSize: '0.85rem' }}>{authError}</p>}
                <input type="password" placeholder="Enter Admin Password" required className="glass-input" value={authForm.password} onChange={(e) => setAuthForm({...authForm, password: e.target.value})} />
                <button type="submit" className="btn-maang-primary" style={{ width: '100%' }}>Secure Login</button>
                <p style={{ margin: '10px 0 0 0', fontSize: '0.85rem', color: '#666', cursor: 'pointer' }} onClick={handleForgotPassword}>
                  Forgot Password?
                </p>
              </form>
            )}

            {authModalView === 'RESET' && (
              <form onSubmit={handlePasswordReset} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <h2 style={{ margin: '0 0 10px 0', color: '#111' }}>Reset Password</h2>
                <p style={{ fontSize: '0.85rem', color: '#555', margin: '0 0 10px 0' }}>An email with a 6-character code has been sent to the institute email.</p>
                {authError && <p style={{ color: '#ef4444', margin: 0, fontSize: '0.85rem' }}>{authError}</p>}
                <input type="text" placeholder="Enter 6-Char Code (e.g. A4!B9$)" required className="glass-input" value={authForm.code} onChange={(e) => setAuthForm({...authForm, code: e.target.value})} />
                <input type="password" placeholder="Enter NEW Password" required className="glass-input" value={authForm.newPassword} onChange={(e) => setAuthForm({...authForm, newPassword: e.target.value})} />
                <button type="submit" className="btn-maang-primary" style={{ width: '100%' }}>Update Password</button>
                <p style={{ margin: '10px 0 0 0', fontSize: '0.85rem', color: '#666', cursor: 'pointer' }} onClick={() => setAuthModalView('LOGIN')}>Back to Login</p>
              </form>
            )}
          </div>
        </div>
      )}


    </div>
  )
}

export default App