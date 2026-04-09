import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import AuthLayout from '../components/AuthLayout.jsx'
import OtpModal   from '../components/OtpModal.jsx'

const API_BASE = import.meta.env.VITE_API_BASE || 'https://api.example.com'

/* ── helpers ── */
const emailValid = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

function pwdStrength(p) {
  let s = 0
  if (p.length >= 8)          s++
  if (/[A-Z]/.test(p))        s++
  if (/[0-9]/.test(p))        s++
  if (/[^A-Za-z0-9]/.test(p)) s++
  return s
}
const PWD_LABELS = ['', 'Weak', 'Fair', 'Good', 'Strong']
const PWD_COLORS = ['', '#ff4444', '#ffaa00', '#44aaff', '#A8FF3E']

/* ── reusable atoms ── */
function Label({ children, opt = false }) {
  return (
    <label className="form-label block mb-[7px]">
      {children}
      {opt && <span className="ml-1.5 text-muted2 normal-case font-normal tracking-normal font-body text-[0.7rem]">(optional)</span>}
    </label>
  )
}

function TextInput({ className = '', ...props }) {
  return (
    <input
      className={`form-input ${className}`}
      {...props}
    />
  )
}

function PwdField({ label, id, value, onChange, show, onToggle, autoComplete }) {
  return (
    <div>
      <Label>{label}</Label>
      <div className="relative">
        <TextInput
          id={id}
          type={show ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          className="pr-12"
          placeholder="••••••••"
        />
        <button type="button" onClick={onToggle}
          className="absolute right-3.5 top-1/2 -translate-y-1/2
            text-muted hover:text-accent transition-colors text-[1.1rem] leading-none">
          {show ? '🙈' : '👁'}
        </button>
      </div>
    </div>
  )
}

/* ── left panel config ── */
const TITLE_LINES = [
  { text: 'START' },
  { text: 'YOUR',   outline: true },
  { text: 'JOURNEY', accent: true },
]
const FEATURES = [
  { text: 'Access to 50+ premium training programs' },
  { text: 'Personalized nutrition & meal planning' },
  { text: 'Live coaching sessions with elite trainers' },
  { text: 'Progress tracking & detailed analytics' },
  { text: 'Exclusive community of champions' },
]

export default function Register() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '',
    phone: '', gender: '', password: '', confirm: '',
  })
  const [terms,     setTerms]     = useState(false)
  const [showPwd,   setShowPwd]   = useState(false)
  const [showCPwd,  setShowCPwd]  = useState(false)
  const [loading,   setLoading]   = useState(false)
  const [fieldErr,  setFieldErr]  = useState({})
  const [otpOpen,   setOtpOpen]   = useState(false)
  const [storedOtp, setStoredOtp] = useState('')

  const set = k => e => {
    setForm(p => ({ ...p, [k]: e.target.value }))
    setFieldErr(p => ({ ...p, [k]: '' }))
  }

  const strength  = pwdStrength(form.password)

  /* ── validation ── */
  const validate = () => {
    const errs = {}
    if (!form.firstName.trim())      errs.firstName = 'Required'
    if (!form.lastName.trim())       errs.lastName  = 'Required'
    if (!emailValid(form.email))     errs.email     = 'Enter a valid email'
    if (form.password.length < 6)   errs.password  = 'Min 6 characters'
    if (form.password !== form.confirm) errs.confirm = 'Passwords do not match'
    if (!terms)                      errs.terms     = 'Please accept the terms'
    setFieldErr(errs)
    return Object.keys(errs).length === 0
  }

  /* ── submit ── */
  const handleSubmit = async e => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    try {
      const res  = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: form.firstName.trim(),
          lastName:  form.lastName.trim(),
          email:     form.email.trim(),
          phone:     form.phone.trim(),
          gender:    form.gender,
          password:  form.password,
        }),
      })
      const data = await res.json()

      if (res.ok || data.success) {
        const otp = data.otp || data.data?.otp || data.verificationCode || ''
        setStoredOtp(String(otp))
        setOtpOpen(true)
        toast.success('Registration successful! Verify your OTP.')
      } else {
        toast.error(data.message || data.error || 'Registration failed.')
      }
    } catch {
      /* ── Demo mode ── */
      setStoredOtp('123456')
      setOtpOpen(true)
      toast.success('Demo: OTP sent! Use 123456')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout titleLines={TITLE_LINES} desc="Join thousands of athletes who have transformed their bodies and minds with PowerPotential's elite training programs." features={FEATURES}>

      {/* ── Form header ── */}
      <div className="mb-8">
        <span className="section-tag">NEW ACCOUNT</span>
        <h2 className="font-display text-[2.4rem] leading-none tracking-wide mb-1.5">
          Create Account
        </h2>
        <p className="text-muted text-[0.87rem]">Fill in your details to get started</p>
      </div>

      {/* ── Form ── */}
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">

        {/* Name row */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label>First Name</Label>
            <TextInput type="text" placeholder="John" value={form.firstName}
              onChange={set('firstName')} autoComplete="given-name"
              className={fieldErr.firstName ? 'border-red-500/60' : ''} />
            {fieldErr.firstName && <p className="text-red-400 text-[0.72rem] mt-1">{fieldErr.firstName}</p>}
          </div>
          <div>
            <Label>Last Name</Label>
            <TextInput type="text" placeholder="Doe" value={form.lastName}
              onChange={set('lastName')} autoComplete="family-name"
              className={fieldErr.lastName ? 'border-red-500/60' : ''} />
            {fieldErr.lastName && <p className="text-red-400 text-[0.72rem] mt-1">{fieldErr.lastName}</p>}
          </div>
        </div>

        {/* Email */}
        <div>
          <Label>Email Address</Label>
          <TextInput type="email" placeholder="john@example.com" value={form.email}
            onChange={set('email')} autoComplete="email"
            className={fieldErr.email ? 'border-red-500/60' : ''} />
          {fieldErr.email && <p className="text-red-400 text-[0.72rem] mt-1">{fieldErr.email}</p>}
        </div>

        {/* Phone */}
        <div>
          <Label opt>Phone Number</Label>
          <TextInput type="tel" placeholder="+1 (555) 000-0000" value={form.phone}
            onChange={set('phone')} autoComplete="tel" />
        </div>

        {/* Gender */}
        <div>
          <Label opt>Gender</Label>
          <select value={form.gender} onChange={set('gender')}
            className="form-input appearance-none cursor-pointer">
            <option value="" disabled>Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
            <option value="prefer-not">Prefer not to say</option>
          </select>
        </div>

        {/* Password */}
        <div>
          <PwdField label="Password" id="reg-pwd" value={form.password}
            onChange={set('password')} show={showPwd} onToggle={() => setShowPwd(p => !p)}
            autoComplete="new-password" />
          {form.password && (
            <div className="mt-2">
              <div className="flex gap-1 mb-1">
                {[1,2,3,4].map(i => (
                  <div key={i} className="flex-1 h-[3px] rounded-full transition-all duration-300"
                    style={{ background: i <= strength ? PWD_COLORS[strength] : 'rgba(255,255,255,0.08)' }} />
                ))}
              </div>
              <span className="text-[0.7rem]" style={{ color: PWD_COLORS[strength] }}>
                {PWD_LABELS[strength]}
              </span>
            </div>
          )}
          {fieldErr.password && <p className="text-red-400 text-[0.72rem] mt-1">{fieldErr.password}</p>}
        </div>

        {/* Confirm password */}
        <div>
          <PwdField label="Confirm Password" id="reg-cpwd" value={form.confirm}
            onChange={set('confirm')} show={showCPwd} onToggle={() => setShowCPwd(p => !p)}
            autoComplete="new-password" />
          {fieldErr.confirm && <p className="text-red-400 text-[0.72rem] mt-1">{fieldErr.confirm}</p>}
        </div>

        {/* Terms */}
        <div>
          <div className="flex items-start gap-2.5">
            <input type="checkbox" id="terms" checked={terms}
              onChange={e => { setTerms(e.target.checked); setFieldErr(p=>({...p,terms:''})) }}
              className="mt-[3px] w-4 h-4 flex-shrink-0 accent-[#A8FF3E] cursor-pointer" />
            <label htmlFor="terms" className="text-[0.83rem] text-muted leading-[1.6] cursor-pointer select-none">
              I agree to the{' '}
              <a href="#" className="text-accent hover:underline">Terms of Service</a>{' '}
              and{' '}
              <a href="#" className="text-accent hover:underline">Privacy Policy</a>
            </label>
          </div>
          {fieldErr.terms && <p className="text-red-400 text-[0.72rem] mt-1">{fieldErr.terms}</p>}
        </div>

        {/* Submit */}
        <button type="submit" disabled={loading}
          className="relative overflow-hidden w-full btn-accent font-cond font-bold
            text-[0.93rem] tracking-[2px] py-[14px] mt-1 rounded-lg
            disabled:opacity-60 disabled:cursor-not-allowed">
          {loading
            ? <span className="flex items-center justify-center gap-2.5">
                <span className="w-[17px] h-[17px] border-2 border-bg/30 border-t-bg rounded-full animate-spin" />
                Creating account...
              </span>
            : 'CREATE ACCOUNT'}
        </button>

        {/* Redirect */}
        <p className="text-center text-[0.87rem] text-muted pt-1">
          Already have an account?{' '}
          <Link to="/login" className="text-accent font-semibold hover:underline">Sign in</Link>
        </p>
      </form>

      {/* OTP Modal */}
      {otpOpen && (
        <OtpModal
          email={form.email}
          storedOtp={storedOtp}
          context="register"
          onSuccess={() => { setOtpOpen(false); navigate('/login') }}
          onClose={() => setOtpOpen(false)}
        />
      )}
    </AuthLayout>
  )
}
