import { useContext, useEffect, useState } from 'react'
import './LoginPop.css'
import { StoreContext } from '../../context/StoreContext'
import { isEmail } from '../../utils'

const LoginPop = () => {
  const { setShowLogin, login, signup } = useContext(StoreContext)
  const [mode, setMode] = useState('Login')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [agree, setAgree] = useState(false)
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setShowLogin(false)
    document.addEventListener('keydown', onKey)
    document.body.classList.add('no-scroll')
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.classList.remove('no-scroll')
    }
  }, [setShowLogin])

  const onChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
    setError('')
  }

  const switchMode = (m) => {
    setMode(m)
    setError('')
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (mode === 'Sign Up' && form.name.trim().length < 2) return setError('Please enter your full name')
    if (!isEmail(form.email)) return setError('Enter a valid email address')
    if (form.password.length < 6) return setError('Password must be at least 6 characters')
    if (mode === 'Sign Up' && !agree) return setError('Please accept the terms to continue')

    setBusy(true)
    const res =
      mode === 'Login'
        ? await login(form.email, form.password)
        : await signup(form.name, form.email, form.password)
    setBusy(false)

    if (!res.ok) return setError(res.error)
    setShowLogin(false)
  }

  return (
    <div className="login-pop" onMouseDown={(e) => e.target === e.currentTarget && setShowLogin(false)}>
      <form className="login-pop-container" onSubmit={onSubmit} noValidate>
        <div className="login-pop-title">
          <div>
            <h2>{mode === 'Login' ? 'Welcome back 👋' : 'Create your account'}</h2>
            <p>
              {mode === 'Login'
                ? 'Sign in to checkout faster and track orders.'
                : 'Join greatstack and start shopping in seconds.'}
            </p>
          </div>
          <button type="button" className="close-btn" onClick={() => setShowLogin(false)} aria-label="Close">
            ✕
          </button>
        </div>

        <div className="login-pop-inputs">
          {mode === 'Sign Up' && (
            <label className="field">
              <span>Full name</span>
              <input name="name" type="text" placeholder="John Doe" value={form.name} onChange={onChange} />
            </label>
          )}
          <label className="field">
            <span>Email</span>
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={onChange}
              autoComplete="email"
            />
          </label>
          <label className="field">
            <span>Password</span>
            <div className="pass-wrap">
              <input
                name="password"
                type={showPass ? 'text' : 'password'}
                placeholder="At least 6 characters"
                value={form.password}
                onChange={onChange}
                autoComplete={mode === 'Login' ? 'current-password' : 'new-password'}
              />
              <button type="button" onClick={() => setShowPass((s) => !s)} aria-label="Toggle password">
                {showPass ? '🙈' : '👁️'}
              </button>
            </div>
          </label>
        </div>

        {mode === 'Sign Up' && (
          <label className="login-pop-condition">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
            <p>By continuing, I agree to the terms of use &amp; privacy policy.</p>
          </label>
        )}

        {error && <div className="login-error">⚠️ {error}</div>}

        <button type="submit" className="btn btn-primary btn-block" disabled={busy}>
          {busy ? 'Please wait...' : mode === 'Sign Up' ? 'Create account' : 'Login'}
        </button>

        {mode === 'Login' ? (
          <p className="switch-text">
            New to greatstack? <span onClick={() => switchMode('Sign Up')}>Create an account</span>
          </p>
        ) : (
          <p className="switch-text">
            Already have an account? <span onClick={() => switchMode('Login')}>Login here</span>
          </p>
        )}
      </form>
    </div>
  )
}

export default LoginPop
