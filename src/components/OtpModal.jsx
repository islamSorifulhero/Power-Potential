import { useState, useRef, useEffect } from 'react'
import toast from 'react-hot-toast'

const API_BASE = import.meta.env.VITE_API_BASE || 'https://api.example.com'

export default function OtpModal({ email, storedOtp, context, onSuccess, onClose }) {
  const [digits,   setDigits]   = useState(['','','','','',''])
  const [error,    setError]    = useState('')
  const [loading,  setLoading]  = useState(false)
  const [success,  setSuccess]  = useState(false)
  const [resendCD, setResendCD] = useState(0)
  const [resendLoading, setResendLoading] = useState(false)
  const inputsRef = useRef([])

  // auto-focus first input on mount
  useEffect(() => {
    setTimeout(() => inputsRef.current[0]?.focus(), 120)
  }, [])

  const handleChange = (val, idx) => {
    const clean = val.replace(/\D/g, '').slice(-1)
    const next  = [...digits]
    next[idx]   = clean
    setDigits(next)
    setError('')
    if (clean && idx < 5) inputsRef.current[idx + 1]?.focus()
    // auto-verify when all filled
    if (clean && next.filter(Boolean).length === 6) {
      setTimeout(() => verifyOtp(next.join('')), 80)
    }
  }

  const handleKey = (e, idx) => {
    if (e.key === 'Backspace') {
      if (!digits[idx] && idx > 0) {
        const next  = [...digits]
        next[idx - 1] = ''
        setDigits(next)
        inputsRef.current[idx - 1]?.focus()
      }
    }
    if (e.key === 'ArrowLeft' && idx > 0) inputsRef.current[idx - 1]?.focus()
    if (e.key === 'ArrowRight' && idx < 5) inputsRef.current[idx + 1]?.focus()
  }

  const handlePaste = (e) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (!pasted) return
    const next = ['','','','','','']
    ;[...pasted].forEach((ch, i) => { next[i] = ch })
    setDigits(next)
    const focusIdx = Math.min(pasted.length, 5)
    inputsRef.current[focusIdx]?.focus()
    if (pasted.length === 6) setTimeout(() => verifyOtp(pasted), 80)
  }

  const verifyOtp = async (otp) => {
    if (loading || success) return
    if (otp.length < 6 || otp.includes('')) {
      setError('Please enter the complete 6-digit OTP.')
      return
    }
    setError('')
    setLoading(true)
    try {
      const res  = await fetch(`${API_BASE}/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      })
      const data = await res.json()
      if (res.ok || data.success) {
        if (data.token) localStorage.setItem('pp_token', data.token)
        setSuccess(true)
        toast.success(context === 'register' ? 'Account verified! 🎉' : 'Login successful! 🏆')
        setTimeout(onSuccess, 1600)
      } else {
        setError(data.message || 'Invalid OTP. Please try again.')
        // shake inputs
        shakeInputs()
      }
    } catch {
      // Demo fallback
      if (otp === storedOtp || otp === '123456') {
        setSuccess(true)
        toast.success(context === 'register' ? 'Account verified! 🎉' : 'Login successful! 🏆')
        setTimeout(onSuccess, 1600)
      } else {
        setError(`Incorrect code. ${storedOtp ? `Demo: ${storedOtp}` : 'Try: 123456'}`)
        shakeInputs()
      }
    } finally {
      setLoading(false)
    }
  }

  const shakeInputs = () => {
    inputsRef.current.forEach(el => {
      if (!el) return
      el.style.borderColor = 'rgba(255,68,68,0.6)'
      el.style.animation = 'shake 0.4s ease'
      setTimeout(() => { el.style.animation = ''; el.style.borderColor = '' }, 500)
    })
  }

  const handleResend = async () => {
    if (resendCD > 0 || resendLoading) return
    setResendLoading(true)
    try {
      await fetch(`${API_BASE}/auth/resend-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      toast.success('New OTP sent to your email!')
    } catch {
      toast.success('OTP resent! (Demo mode)')
    } finally {
      setResendLoading(false)
    }
    let cd = 30
    setResendCD(cd)
    const t = setInterval(() => {
      cd--
      setResendCD(cd)
      if (cd <= 0) clearInterval(t)
    }, 1000)
  }

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget && context === 'login') onClose?.()
  }

  return (
    <div
      onClick={handleOverlayClick}
      className="fixed inset-0 z-[9999] flex items-center justify-center px-4"
      style={{
        background: 'rgba(0,0,0,0.88)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        animation: 'overlayIn 0.22s ease',
      }}>
      <div
        className="relative w-full max-w-[420px] bg-[#1a1a1a] text-center rounded-[18px]
          border border-accent/[0.14] px-9 py-11 modal-scroll overflow-y-auto max-h-[90vh]"
        style={{ animation: 'modalSlideIn 0.32s cubic-bezier(0.4,0,0.2,1)' }}>

        {success ? (
          /* ── Success state ── */
          <div className="flex flex-col items-center gap-5 py-4">
            <div className="w-[72px] h-[72px] rounded-full border-2 border-accent
              bg-accent/[0.1] flex items-center justify-center"
              style={{ animation: 'popRing 0.45s cubic-bezier(0.4,0,0.2,1)' }}>
              <svg viewBox="0 0 36 36" fill="none" className="w-9 h-9">
                <path d="M8 18l7 7L28 12" stroke="#A8FF3E" strokeWidth="2.5"
                  strokeLinecap="round" strokeLinejoin="round"
                  style={{ animation: 'drawCheck 0.4s 0.3s ease both', strokeDasharray: 30, strokeDashoffset: 30 }} />
              </svg>
            </div>
            <h3 className="font-display text-[2rem] leading-none">
              {context === 'register' ? 'Account Created!' : 'Verified!'}
            </h3>
            <p className="text-muted text-[0.88rem]">
              {context === 'register'
                ? 'Redirecting you to login...'
                : 'Logging you in now...'}
            </p>
            <div className="w-full bg-white/[0.06] rounded-full h-1 overflow-hidden mt-1">
              <div className="h-full bg-accent rounded-full"
                style={{ animation: 'progressFill 1.6s linear' }} />
            </div>
          </div>
        ) : (
          /* ── OTP entry ── */
          <>
            {/* Icon */}
            <div className="w-[60px] h-[60px] mx-auto mb-5 rounded-full
              bg-accent/[0.08] border border-accent/[0.2] flex items-center justify-center text-2xl">
              {context === 'register' ? '📱' : '🔐'}
            </div>

            <h3 className="font-display text-[1.9rem] leading-none mb-2.5">Verify OTP</h3>
            <p className="text-muted text-[0.88rem] leading-[1.78] mb-5">
              Enter the 6-digit code sent to<br />
              <span className="text-accent font-semibold">{email}</span>
            </p>

            {/* Demo hint */}
            {storedOtp && (
              <div className="mb-5 flex items-center justify-center gap-2
                text-[0.77rem] text-accent bg-accent/[0.06] border border-accent/[0.14]
                rounded-lg px-4 py-2.5">
                <span>🔑</span>
                <span>Demo OTP: <strong className="font-display text-[1rem]">{storedOtp}</strong></span>
              </div>
            )}

            {/* 6 inputs */}
            <div className="flex justify-center gap-2.5 mb-3" onPaste={handlePaste}>
              {digits.map((d, i) => (
                <input
                  key={i}
                  ref={el => (inputsRef.current[i] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={d}
                  onChange={e => handleChange(e.target.value, i)}
                  onKeyDown={e => handleKey(e, i)}
                  disabled={loading || success}
                  className="w-[50px] h-[58px] bg-white/[0.04] text-center outline-none rounded-lg
                    font-display text-[1.65rem] leading-none caret-accent
                    border transition-all duration-200"
                  style={{
                    border: d ? '1px solid rgba(168,255,62,0.45)' : '1px solid rgba(255,255,255,0.08)',
                    color: d ? '#A8FF3E' : '#fff',
                    boxShadow: d ? '0 0 0 3px rgba(168,255,62,0.06)' : 'none',
                  }}
                />
              ))}
            </div>

            {/* Error */}
            {error && (
              <p className="text-[0.8rem] text-red-400 mb-3 flex items-center justify-center gap-1.5">
                <span>⚠</span> {error}
              </p>
            )}

            {/* Resend */}
            <p className="text-[0.83rem] text-muted mb-5">
              {resendCD > 0
                ? <span>Resend in <span className="text-accent font-semibold">{resendCD}s</span></span>
                : <span>
                    Didn't receive it?{' '}
                    <button onClick={handleResend} disabled={resendLoading}
                      className="text-accent hover:underline bg-transparent border-none text-[0.83rem] cursor-pointer disabled:opacity-50">
                      {resendLoading ? 'Sending...' : 'Resend OTP'}
                    </button>
                  </span>
              }
            </p>

            {/* Verify button */}
            <button
              onClick={() => verifyOtp(digits.join(''))}
              disabled={loading || digits.some(d => !d)}
              className="w-full font-cond font-bold text-[0.95rem] tracking-[2px] uppercase
                text-bg bg-accent py-[14px] rounded-lg transition-all duration-250
                hover:bg-accent2 hover:shadow-[0_6px_20px_rgba(168,255,62,0.35)]
                disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2.5">
              {loading
                ? <><span className="w-[16px] h-[16px] border-2 border-bg/30 border-t-bg rounded-full animate-spin" /> Verifying...</>
                : context === 'login' ? 'VERIFY & LOGIN' : 'VERIFY OTP'
              }
            </button>

            {/* Close (login only) */}
            {context === 'login' && (
              <button onClick={onClose}
                className="mt-4 text-[0.78rem] text-muted hover:text-white transition-colors w-full">
                Cancel
              </button>
            )}
          </>
        )}
      </div>

      <style>{`
        @keyframes overlayIn    { from{opacity:0} to{opacity:1} }
        @keyframes modalSlideIn { from{opacity:0;transform:scale(0.92) translateY(22px)} to{opacity:1;transform:scale(1) translateY(0)} }
        @keyframes popRing      { from{transform:scale(0)} 60%{transform:scale(1.12)} to{transform:scale(1)} }
        @keyframes drawCheck    { to{stroke-dashoffset:0} }
        @keyframes progressFill { from{width:0} to{width:100%} }
        @keyframes shake        { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-6px)} 60%{transform:translateX(6px)} }
      `}</style>
    </div>
  )
}
