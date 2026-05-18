const skills = ['React', 'TypeScript', 'Node.js', 'Python', 'CSS', 'Git', 'Java', 'Machine Learning', 'AWS', 'PyTorch', 'SQL', 'Docker']

export default function About() {
  return (
    <div className="page">
      <h1>About</h1>
      <p>Rising 2nd year CS student at UVA</p>
      <p>I've previously interned at Armedia LLC.</p>
      <div id="spacer" style={{ height: 30 }} />
      <h2>Skills</h2>
      <div className="chips">
        {skills.map(s => <span className="chip" key={s}>{s}</span>)}
      </div>
    </div>
  )
}
