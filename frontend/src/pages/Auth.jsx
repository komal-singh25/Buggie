import { Link, useNavigate } from 'react-router-dom'
import { Button, Field, Input } from '../components/ui'
import logo from '../assets/logo.png'

export default function Auth({ mode }) {
  const nav = useNavigate(); const reg = mode === 'register'
  const submit = (e) => { e.preventDefault(); nav('/') } // wire to POST /api/auth/login | /register
  return (
    <div className="auth"><form className="auth-box" onSubmit={submit}>
      <img src={logo} alt="Buggie" />
      <div><h1>{reg ? 'Create your account' : 'Welcome back'}</h1><p className="muted">{reg ? 'Start tracking issues with your team.' : 'Log in to continue to Buggie.'}</p></div>
      {reg && <Field label="Full name"><Input required placeholder="Alex Rivera" /></Field>}
      <Field label="Email"><Input type="email" required placeholder="you@company.com" /></Field>
      <Field label="Password"><Input type="password" required minLength={8} placeholder="At least 8 characters" /></Field>
      <Button type="submit" block>{reg ? 'Create account' : 'Log in'}</Button>
      <p className="small muted" style={{ textAlign: 'center' }}>{reg ? 'Already have an account? ' : 'New to Buggie? '}
        <Link to={reg ? '/login' : '/register'} style={{ color: 'var(--accent)' }}>{reg ? 'Log in' : 'Create an account'}</Link></p>
    </form></div>
  )
}
