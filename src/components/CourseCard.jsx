export default function CourseCard({ title, duration, id }) {
  return (
    <div className="glass-card">
      <div className="card-badge">{id}</div>
      <h3>{title}</h3>
      <p>⏱ {duration}</p>
      <button className="btn-enroll">Learn More</button>
    </div>
  )
}