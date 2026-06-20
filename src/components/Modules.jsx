import { RevealContainer, RevealItem } from './MotionReveal';

export default function Modules({ courses, isLoading }) {
  return (
    <section className="modules-section" style={{ padding: '150px 5% 100px 5%', minHeight: '100vh' }}>
      <div className="layout-container">
        <RevealContainer className="centered-header" style={{ marginBottom: '50px' }}>
          <RevealItem>
            <h2 className="section-title">Soft Skills <br/><span className="hero-highlight">Training Modules</span></h2>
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
  );
}