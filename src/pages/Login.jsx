import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import AuthLayout from '../components/AuthLayout.jsx'
import OtpModal   from '../components/OtpModal.jsx'

const API_BASE = import.meta.env.VITE_API_BASE || 'https://api.example.com'

const emailValid = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

/* ── Success overlay shown before redirect ── */
function SuccessOverlay() {
  return (
    <div
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center gap-5 text-center"
      style={{
        background: 'rgba(13,13,13,0.96)',
        backdropFilter: 'blur(24px)',
        animation: 'overlayIn 0.3s ease',
      }}>
      {/* Check circle */}
      <div
        className="w-[90px] h-[90px] rounded-full border-2 border-accent bg-accent/[0.1]
          flex items-center justify-center"
        style={{ animation: 'popRing 0.45s cubic-bezier(0.4,0,0.2,1)' }}>
        <svg viewBox="0 0 44 44" fill="none" className="w-11 h-11">
          <path d="M9 22l9 9L35 13" stroke="#A8FF3E" strokeWidth="3"
            strokeLinecap="round" strokeLinejoin="round"
            style={{
              strokeDasharray: 44,
              strokeDashoffset: 0,
              animation: 'drawCheck 0.5s 0.35s ease both',
            }} />
        </svg>
      </div>
      <p className="font-display text-[2.8rem] tracking-wide"
        style={{ animation: 'fadeUp 0.5s 0.3s ease both' }}>
        Welcome Back!
      </p>
      <p className="text-muted text-[0.95rem]"
        style={{ animation: 'fadeUp 0.5s 0.45s ease both' }}>
        Login successful. Taking you home...
      </p>
      <div className="w-[200px] h-[3px] bg-white/[0.06] rounded-full overflow-hidden mt-2"
        style={{ animation: 'fadeUp 0.5s 0.5s ease both' }}>
        <div className="h-full bg-accent rounded-full"
          style={{ animation: 'progressFill 1.8s linear' }} />
      </div>

      <style>{`
        @keyframes overlayIn    { from{opacity:0} to{opacity:1} }
        @keyframes popRing      { from{transform:scale(0)} 60%{transform:scale(1.12)} to{transform:scale(1)} }
        @keyframes drawCheck    { from{stroke-dashoffset:44} to{stroke-dashoffset:0} }
        @keyframes fadeUp       { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
        @keyframes progressFill { from{width:0%} to{width:100%} }
      `}</style>
    </div>
  )
}

/* ── left panel config ── */
const TITLE_LINES = [
  { text: 'WELCOME' },
  { text: 'BACK',  outline: true },
  { text: 'CHAMP', accent: true },
]
const FEATURES = [
  { icon: '🏆', text: 'Pick up where you left off' },
  { icon: '📊', text: 'View your progress analytics' },
  { icon: '💪', text: "Access today's personalized workout" },
  { icon: '🥗', text: 'Check your daily nutrition targets' },
  { icon: '🤝', text: 'Connect with your elite coach' },
]

export default function Login() {
  const navigate = useNavigate()

  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [showPwd,  setShowPwd]  = useState(false)
  const [loading,  setLoading]  = useState(false)
  const [errors,   setErrors]   = useState({})
  const [success,  setSuccess]  = useState(false)
  const [otpOpen,  setOtpOpen]  = useState(false)
  const [storedOtp,setStoredOtp]= useState('')

  const goHome = () => {
    setOtpOpen(false)
    setSuccess(true)
    setTimeout(() => navigate('/'), 1900)
  }

  const validate = () => {
    const e = {}
    if (!emailValid(email))  e.email    = 'Enter a valid email address'
    if (!password)           e.password = 'Password is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async ev => {
    ev.preventDefault()
    if (!validate()) return

    setLoading(true)
    try {
      const res  = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      })
      const data = await res.json()

      if (res.ok || data.success) {
        /* store credentials */
        const token = data.token || data.data?.token || data.accessToken || ''
        const user  = data.user  || data.data?.user  || { email }
        localStorage.setItem('pp_token', token)
        localStorage.setItem('pp_user',  JSON.stringify(user))
        if (remember) localStorage.setItem('pp_remember', '1')

        /* OTP required? */
        if (data.requireOtp || data.otp || data.verificationCode) {
          const otp = String(data.otp || data.verificationCode || '')
          setStoredOtp(otp)
          setOtpOpen(true)
          toast.success('OTP sent to your email!')
        } else {
          goHome()
          toast.success('Welcome back! 🏆')
        }
      } else {
        toast.error(data.message || data.error || 'Invalid email or password.')
      }
    } catch {
      /* ── Demo mode ── */
      localStorage.setItem('pp_token', `demo_${Date.now()}`)
      localStorage.setItem('pp_user',  JSON.stringify({ email }))
      goHome()
      toast.success('Demo login successful! 🎉')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {success && <SuccessOverlay />}

      <AuthLayout titleLines={TITLE_LINES}
        desc="Your progress awaits. Sign in to access your personalized training programs, track performance, and connect with your coaches."
        features={FEATURES}>

        {/* ── Header ── */}
        <div className="mb-8">
          <span className="section-tag">SIGN IN</span>
          <h2 className="font-display text-[2.4rem] leading-none tracking-wide mb-1.5">
            Welcome Back
          </h2>
          <p className="text-muted text-[0.87rem]">Enter your credentials to continue</p>
        </div>

        {/* ── Form ── */}
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">

          {/* Email */}
          <div>
            <label className="form-label block mb-[7px]">Email Address</label>
            <input
              type="email"
              placeholder="john@example.com"
              value={email}
              onChange={e => { setEmail(e.target.value); setErrors(p=>({...p,email:''})) }}
              autoComplete="email"
              className={`form-input ${errors.email ? 'border-red-500/60' : ''}`}
            />
            {errors.email && (
              <p className="text-red-400 text-[0.72rem] mt-1 flex items-center gap-1">
                <span>⚠</span>{errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-[7px]">
              <label className="form-label">Password</label>
              <a href="#"
                className="text-[0.76rem] text-accent hover:underline font-cond tracking-wide">
                Forgot password?
              </a>
            </div>
            <div className="relative">
              <input
                type={showPwd ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={e => { setPassword(e.target.value); setErrors(p=>({...p,password:''})) }}
                autoComplete="current-password"
                className={`form-input pr-12 ${errors.password ? 'border-red-500/60' : ''}`}
              />
              <button type="button" onClick={() => setShowPwd(p => !p)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2
                  text-muted hover:text-accent transition-colors text-[1.1rem] leading-none">
                {showPwd ? '🙈' : '👁'}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-400 text-[0.72rem] mt-1 flex items-center gap-1">
                <span>⚠</span>{errors.password}
              </p>
            )}
          </div>

          {/* Remember me */}
          <div className="flex items-center gap-2.5 -mt-1">
            <input type="checkbox" id="remember" checked={remember}
              onChange={e => setRemember(e.target.checked)}
              className="w-4 h-4 accent-[#A8FF3E] cursor-pointer flex-shrink-0" />
            <label htmlFor="remember"
              className="text-[0.83rem] text-muted cursor-pointer select-none leading-none">
              Remember me on this device
            </label>
          </div>

          {/* Submit */}
          <button type="submit" disabled={loading}
            className="relative overflow-hidden w-full btn-accent font-cond font-bold
              text-[0.93rem] tracking-[2px] py-[14px] mt-1 rounded-lg
              disabled:opacity-60 disabled:cursor-not-allowed">
            {loading
              ? <span className="flex items-center justify-center gap-2.5">
                  <span className="w-[17px] h-[17px] border-2 border-bg/30 border-t-bg rounded-full animate-spin" />
                  Signing in...
                </span>
              : 'SIGN IN'}
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 text-muted2 text-[0.78rem] py-0.5">
            <div className="flex-1 h-px bg-white/[0.07]" />
            <span>or continue with</span>
            <div className="flex-1 h-px bg-white/[0.07]" />
          </div>

          {/* Redirect */}
          <p className="text-center text-[0.87rem] text-muted">
            Don't have an account?{' '}
            <Link to="/register" className="text-accent font-semibold hover:underline">
              Create one free
            </Link>
          </p>
        </form>

        {/* Demo note */}
        <div className="mt-6 px-4 py-3.5 rounded-lg border border-accent/[0.1] bg-accent/[0.04]
          text-[0.77rem] text-muted leading-[1.72]">
          <span className="text-accent font-semibold">Demo Mode:</span>{' '}
          If the API is not configured, any valid email and password will log you in for testing purposes.
        </div>

        {/* OTP Modal */}
        {otpOpen && (
          <OtpModal
            email={email}
            storedOtp={storedOtp}
            context="login"
            onSuccess={goHome}
            onClose={() => setOtpOpen(false)}
          />
        )}
      </AuthLayout>
    </>
  )
}
