import { RevealContainer, RevealItem } from './MotionReveal';
import { FaBuilding, FaBriefcase, FaQuoteLeft, FaStar, FaRegStar, FaGraduationCap } from 'react-icons/fa';
import AnimatedCounter from './AnimatedCounter';

export default function Placements({ testimonials }) {
  // A mock array of top Bangalore companies to display in a grid
  const topCompanies = [
    "TCS", "Infosys", "Wipro", "Accenture", "Cognizant", 
    "Capgemini", "IBM", "Tech Mahindra", "Amazon", "Oracle"
  ];

  return (
    <section className="placements-section" style={{ padding: '150px 5% 100px 5%', minHeight: '100vh' }}>
      <div className="layout-container">
        
        {/* --- PAGE HEADER --- */}
        <RevealContainer className="centered-header" style={{ marginBottom: '60px' }}>
          <RevealItem>
            <div className="location-pill" style={{ background: 'rgba(5, 150, 105, 0.1)', color: '#059669', border: 'none', marginBottom: '15px' }}>
              <FaGraduationCap style={{ marginRight: '6px' }}/> ALUMNI SUCCESS
            </div>
          </RevealItem>
          <RevealItem>
            <h2 className="section-title">
              Our Students Work At <span className="hero-highlight">Top MNCs</span>
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="hero-subtitle" style={{ maxWidth: '700px' }}>
              Exceptional communication is the ultimate key to cracking top corporate interviews. See where our Bangalore alumni are building their careers.
            </p>
          </RevealItem>
        </RevealContainer>

        {/* --- PLACEMENT STATS --- */}
        <RevealContainer className="power-grid" style={{ marginBottom: '80px' }}>
          <RevealItem>
            <div className="ultra-glass-box power-card glowing-card">
              <div className="power-percent"><AnimatedCounter target={85} suffix="%" delayMs={500} /></div>
              <h4 className="power-card-title">Placement Rate</h4>
              <p className="power-card-text">Of our certified students secure corporate roles within 3 months.</p>
            </div>
          </RevealItem>
          <RevealItem>
            <div className="ultra-glass-box power-card glowing-card">
              <div className="power-percent"><AnimatedCounter target={500} suffix="+" delayMs={500} /></div>
              <h4 className="power-card-title">Hiring Partners</h4>
              <p className="power-card-text">Companies across Bangalore that trust and hire our alumni.</p>
            </div>
          </RevealItem>
          <RevealItem>
            <div className="ultra-glass-box power-card glowing-card">
              <div className="power-percent"><AnimatedCounter target={40} suffix="%" delayMs={500} /></div>
              <h4 className="power-card-title">Salary Hike</h4>
              <p className="power-card-text">Average salary increase reported by working professionals after training.</p>
            </div>
          </RevealItem>
        </RevealContainer>

        {/* --- TOP COMPANIES GRID --- */}
        <RevealContainer className="centered-header" style={{ marginBottom: '40px' }}>
          <RevealItem>
            <h3 style={{ fontSize: '1.8rem', color: '#111', fontWeight: '800' }}><FaBuilding style={{ color: '#d97706', marginRight: '10px' }}/> Top Recruiters</h3>
          </RevealItem>
        </RevealContainer>
        
        <RevealContainer style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'center', marginBottom: '100px' }}>
          {topCompanies.map((company, index) => (
            <RevealItem key={index}>
              <div className="ultra-glass-box" style={{ padding: '15px 30px', fontWeight: '700', color: '#333', fontSize: '1.1rem', letterSpacing: '1px' }}>
                {company}
              </div>
            </RevealItem>
          ))}
        </RevealContainer>

        {/* --- FULL TESTIMONIALS GRID --- */}
        <RevealContainer className="centered-header" style={{ marginBottom: '40px' }}>
          <RevealItem>
            <h3 style={{ fontSize: '1.8rem', color: '#111', fontWeight: '800' }}><FaBriefcase style={{ color: '#d97706', marginRight: '10px' }}/> Real Success Stories</h3>
          </RevealItem>
        </RevealContainer>

        <RevealContainer style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          {testimonials && testimonials.length > 0 ? (
            testimonials.map((test) => (
              <RevealItem key={test.id}>
                <div className="ultra-glass-box testimonial-card glowing-card" style={{ height: '100%' }}>
                  <div className="testimonial-header">
                    <FaQuoteLeft className="quote-icon" />
                    <div className="star-rating">
                      {[...Array(5)].map((_, index) => (
                        index < test.rating ? <FaStar key={index} /> : <FaRegStar key={index} />
                      ))}
                    </div>
                  </div>
                  <p className="testimonial-content" style={{ minHeight: '100px' }}>"{test.content}"</p>
                  <div className="testimonial-author">
                    <img src={test.image_url} alt={test.name} />
                    <div className="author-info">
                      <h4>— {test.name}</h4>
                      <span>{test.role}</span>
                    </div>
                  </div>
                </div>
              </RevealItem>
            ))
          ) : (
            <div style={{ textAlign: 'center', width: '100%', color: '#666' }}>Loading success stories...</div>
          )}
        </RevealContainer>

      </div>
    </section>
  );
}