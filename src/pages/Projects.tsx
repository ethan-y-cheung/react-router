const projects = [
  { title: 'Portfolio Site', desc: 'This site, built with React + React Router.' },
  { title: 'Todo App', desc: 'React + task tracker.' },
  { title: 'Weather App', desc: 'Weather app built with React, + daily news.' },
]

export default function Projects() {
  return (
    <div className="page">
      <h1>Projects</h1>
      {projects.map(p => (
        <div className="card" key={p.title}>
          <h3>{p.title}</h3>
          <p>{p.desc}</p>
          <a href="#" onClick={e => e.preventDefault()}>View details →</a>
        </div>
      ))}
    </div>
  )
}
