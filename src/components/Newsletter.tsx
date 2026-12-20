import { useState, type FormEvent } from 'react'
import { Mail } from 'lucide-react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (email.trim()) setSubscribed(true)
  }
  return <section className="newsletter">
    <div className="mail-illustration"><Mail size={34} /></div>
    <div className="newsletter-copy"><h3>Don’t miss out on cuteness! 💌</h3><p>Join our girl gang & get <b>10% OFF</b> on your first order!</p></div>
    <form onSubmit={submit}><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email" required aria-label="Email address" /><button className="button button-dark">{subscribed ? 'You’re In! ♥' : 'Join Now ♥'}</button></form>
  </section>
}