import { useState } from 'react'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [name, setName] = useState('')

  return (
    <div className="page">
      <h1>Contact</h1>
      <form onSubmit={e => { e.preventDefault(); setSent(true) }}>
        <input placeholder="Name" required value={name} onChange={e => setName(e.target.value)} />
        <input placeholder="Email" type="email" required />
        <textarea placeholder="Message" rows={4} required />
        <button type="submit">Send</button>
      </form>
      {sent && <div className="success">Thanks{name && `, ${name}`}! Your message has been received.</div>}
    </div>
  )
}
