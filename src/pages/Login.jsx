import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CircleAlert, CircleCheck, Eye, EyeOff, X } from 'lucide-react'
import './Login.css'
import { ALLOWED_EMAIL, isAllowedEmail, isValidCredentials } from '../auth'
import { fadeIn, fadeUp, pageFade, slideRight, tapScale } from '../motion'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const DEMO_OTP = '123456'

export default function Login({ onSignedIn }) {
  const [mode, setMode] = useState('password')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [otp, setOtp] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')
  const [busy, setBusy] = useState(false)
  const [showForgot, setShowForgot] = useState(false)
  const [showPrivacy, setShowPrivacy] = useState(false)

  const title = useMemo(() => {
    if (showForgot) return 'Reset Password'
    if (mode === 'otp') return 'Sign In with OTP'
    return 'Sign In'
  }, [mode, showForgot])

  const subtitle = useMemo(() => {
    if (showForgot) return 'We’ll send a reset link to your email'
    if (mode === 'otp') return 'Sign in with a one-time code'
    return 'Enter your details to continue'
  }, [mode, showForgot])

  function validateEmail() {
    if (!email.trim()) return 'Email is required.'
    if (!EMAIL_RE.test(email.trim())) return 'Enter a valid email address.'
    return ''
  }

  async function simulateWait() {
    setBusy(true)
    await new Promise((resolve) => setTimeout(resolve, 650))
    setBusy(false)
  }

  async function handlePasswordSignIn(event) {
    event.preventDefault()
    setError('')
    setInfo('')

    const emailError = validateEmail()
    if (emailError) {
      setError(emailError)
      return
    }
    if (!password) {
      setError('Password is required.')
      return
    }

    await simulateWait()

    if (!isValidCredentials(email, password)) {
      setError('Invalid email or password.')
      return
    }

    onSignedIn({
      email: ALLOWED_EMAIL,
      method: 'password',
      signedInAt: new Date().toISOString(),
    })
  }

  async function handleSendOtp(event) {
    event.preventDefault()
    setError('')
    setInfo('')

    const emailError = validateEmail()
    if (emailError) {
      setError(emailError)
      return
    }

    await simulateWait()

    if (!isAllowedEmail(email)) {
      setError('Invalid email or password.')
      return
    }

    setOtpSent(true)
    setInfo(`OTP sent to ${ALLOWED_EMAIL}.`)
  }

  async function handleVerifyOtp(event) {
    event.preventDefault()
    setError('')
    setInfo('')

    if (!otp.trim()) {
      setError('Enter the OTP sent to your email.')
      return
    }
    if (!isAllowedEmail(email) || otp.trim() !== DEMO_OTP) {
      setError('Invalid OTP.')
      return
    }

    await simulateWait()
    onSignedIn({
      email: ALLOWED_EMAIL,
      method: 'otp',
      signedInAt: new Date().toISOString(),
    })
  }

  async function handleReset(event) {
    event.preventDefault()
    setError('')
    setInfo('')

    const emailError = validateEmail()
    if (emailError) {
      setError(emailError)
      return
    }

    await simulateWait()
    setInfo('If this email exists, a reset link has been sent.')
  }

  function switchToOtp() {
    setMode('otp')
    setShowForgot(false)
    setError('')
    setInfo('')
    setOtp('')
    setOtpSent(false)
  }

  function switchToPassword() {
    setMode('password')
    setShowForgot(false)
    setError('')
    setInfo('')
  }

  return (
    <motion.div className="login-page" variants={pageFade} initial="initial" animate="animate" exit="exit">
      <motion.aside className="login-brand" aria-hidden="true" variants={fadeIn} initial="hidden" animate="show">
        <motion.img
          className="login-brand-art"
          src="/voltuswave-bg.png?v=2"
          alt=""
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="login-brand-shade" />
      </motion.aside>
      <div className="login-panel">
        <motion.section
          className="login-card"
          aria-label="Sign in"
          variants={slideRight}
          initial="hidden"
          animate="show"
        >
          <div className="login-body">
          <AnimatePresence mode="wait">
            <motion.h1 key={title} variants={fadeUp} initial="hidden" animate="show" exit={{ opacity: 0, y: -8 }}>
              {title}
            </motion.h1>
          </AnimatePresence>
          <p className="login-subtitle">{subtitle}</p>

          <div className="login-stack">
          <AnimatePresence>
            {error ? (
              <motion.p
                key="error"
                className="banner banner-error"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
              >
                <CircleAlert size={16} strokeWidth={2} />
                {error}
              </motion.p>
            ) : null}
            {info ? (
              <motion.p
                key="info"
                className="banner banner-info"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
              >
                <CircleCheck size={16} strokeWidth={2} />
                {info}
              </motion.p>
            ) : null}
          </AnimatePresence>

          <AnimatePresence mode="wait">
          {showForgot ? (
            <motion.form
              key="forgot"
              onSubmit={handleReset}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.25 }}
            >
              <label className="field">
                <span>Email</span>
                <input
                  type="email"
                  autoComplete="email"
                  placeholder="name@email.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </label>
              <motion.button className="btn btn-primary" type="submit" disabled={busy} whileTap={tapScale}>
                {busy ? 'Sending...' : 'Send Reset Link'}
              </motion.button>
              <motion.button
                className="btn btn-link"
                type="button"
                whileTap={tapScale}
                onClick={() => {
                  setShowForgot(false)
                  setError('')
                  setInfo('')
                }}
              >
                Back to Sign In
              </motion.button>
            </motion.form>
          ) : mode === 'password' ? (
            <motion.form
              key="password"
              onSubmit={handlePasswordSignIn}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.25 }}
            >
              <label className="field">
                <span>Email</span>
                <input
                  type="email"
                  autoComplete="email"
                  placeholder="name@email.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </label>

              <label className="field">
                <span>Password</span>
                <div className="password-wrap">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                  />
                  <motion.button
                    className="eye-btn"
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    whileTap={tapScale}
                    onClick={() => setShowPassword((value) => !value)}
                  >
                    {showPassword ? (
                      <EyeOff size={18} strokeWidth={1.8} />
                    ) : (
                      <Eye size={18} strokeWidth={1.8} />
                    )}
                  </motion.button>
                </div>
              </label>

              <div className="forgot-row">
                <button
                  className="text-link"
                  type="button"
                  onClick={() => {
                    setShowForgot(true)
                    setError('')
                    setInfo('')
                  }}
                >
                  Forgot Password?
                </button>
              </div>

              <motion.button className="btn btn-primary" type="submit" disabled={busy} whileTap={tapScale}>
                {busy ? 'Signing in...' : 'Sign In'}
              </motion.button>
            </motion.form>
          ) : (
            <motion.form
              key="otp"
              onSubmit={otpSent ? handleVerifyOtp : handleSendOtp}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.25 }}
            >
              <label className="field">
                <span>Email</span>
                <input
                  type="email"
                  autoComplete="email"
                  placeholder="name@email.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </label>

              <AnimatePresence>
                {otpSent ? (
                  <motion.label
                    className="field"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <span>OTP</span>
                    <input
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      placeholder="6-digit OTP"
                      value={otp}
                      onChange={(event) => setOtp(event.target.value)}
                      maxLength={6}
                    />
                  </motion.label>
                ) : null}
              </AnimatePresence>

              <motion.button className="btn btn-primary" type="submit" disabled={busy} whileTap={tapScale}>
                {busy
                  ? otpSent
                    ? 'Verifying...'
                    : 'Sending...'
                  : otpSent
                    ? 'Verify OTP'
                    : 'Send OTP'}
              </motion.button>
            </motion.form>
          )}
          </AnimatePresence>

          {!showForgot ? (
            <>
              <div className="divider" role="separator">
                <span>Or</span>
              </div>
              {mode === 'password' ? (
                <motion.button className="btn btn-outline" type="button" onClick={switchToOtp} whileTap={tapScale}>
                  Use OTP
                </motion.button>
              ) : (
                <motion.button className="btn btn-outline" type="button" onClick={switchToPassword} whileTap={tapScale}>
                  Use Password
                </motion.button>
              )}
            </>
          ) : null}
          </div>
          </div>

          <p className="legal">
            By clicking continue, you agree to our{' '}
            <button className="text-link" type="button" onClick={() => setShowPrivacy(true)}>
              Privacy Policy
            </button>
            .
          </p>
        </motion.section>
      </div>

      <AnimatePresence>
        {showPrivacy ? (
          <motion.div
            className="modal-backdrop"
            onClick={() => setShowPrivacy(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="modal"
              role="dialog"
              aria-labelledby="privacy-title"
              onClick={(event) => event.stopPropagation()}
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
            >
              <h2 id="privacy-title">Privacy Policy</h2>
              <p>
                VoltusWave uses your email only to authenticate this local demo. No
                credentials are sent to a remote server.
              </p>
              <motion.button className="btn btn-primary" type="button" onClick={() => setShowPrivacy(false)} whileTap={tapScale}>
                <X size={16} strokeWidth={2} />
                Close
              </motion.button>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  )
}
