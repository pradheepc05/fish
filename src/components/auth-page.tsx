import { useState } from 'react';
import { Icon, Logo } from './icons';

interface AuthPageProps {
  redirectMessage?: string | null;
  onSignInSuccess?: (email: string) => void;
  onContinueAsGuest: () => void;
}

export default function AuthPage({
  redirectMessage,
  onSignInSuccess,
  onContinueAsGuest,
}: AuthPageProps) {
  const demoEmail = import.meta.env.VITE_DEMO_CLIENT_EMAIL || 'client@freshcatch.com';
  const demoPassword = import.meta.env.VITE_DEMO_CLIENT_PASSWORD || 'freshcatch123';
  const [mode, setMode] = useState<'signin' | 'register'>('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const resolvedEmail = email.trim() || demoEmail;
    if (onSignInSuccess) {
      onSignInSuccess(resolvedEmail);
      return;
    }
    if (mode === 'signin') {
      setNotice(`Signed in as ${resolvedEmail} (demo mode).`);
    } else {
      setNotice(`Account created for ${fullName || resolvedEmail} (demo mode).`);
    }
  };

  return (
    <section className="auth-page" id="account" aria-labelledby="auth-title">
      <div className="auth-card">
        <div className="auth-brand">
          <span className="auth-logo-box">
            <Logo />
          </span>
          <h1 id="auth-title">
            FRESH CATCH <span>ACCOUNT</span>
          </h1>
          <p className="auth-subtitle">Customer Sign In &amp; Registration • Port 5000</p>
        </div>

        <div className="auth-tabs" role="tablist" aria-label="Account mode">
          <button
            type="button"
            role="tab"
            className={mode === 'signin' ? 'is-active' : undefined}
            aria-selected={mode === 'signin'}
            onClick={() => {
              setMode('signin');
              setNotice(null);
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            role="tab"
            className={mode === 'register' ? 'is-active' : undefined}
            aria-selected={mode === 'register'}
            onClick={() => {
              setMode('register');
              setNotice(null);
            }}
          >
            Create Account
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {redirectMessage && (
            <p className="auth-notice" role="status">
              {redirectMessage}
            </p>
          )}
          {mode === 'register' && (
            <label className="auth-field">
              <span>Full Name</span>
              <div className="auth-input-wrap">
                <Icon name="user" />
                <input
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>
            </label>
          )}

          <label className="auth-field">
            <span>Email Address</span>
            <div className="auth-input-wrap">
              <Icon name="mail" />
              <input
                type="email"
                required
                placeholder="client@freshcatch.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </label>

          <label className="auth-field">
            <span>Password</span>
            <div className="auth-input-wrap">
              <Icon name="lock" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </label>

          <button type="submit" className="auth-submit-btn">
            <span>{mode === 'signin' ? 'Sign In' : 'Create Account'}</span>
            <Icon name="arrow" />
          </button>

          {notice && (
            <p className="auth-notice" role="status">
              {notice}
            </p>
          )}
        </form>

        {mode === 'signin' && (
          <div className="auth-demo-box">
            <p className="auth-demo-title">LOCAL DEVELOPMENT DEMO CREDENTIALS</p>
            <p className="auth-demo-line">Email: {demoEmail}</p>
            <p className="auth-demo-line">
              Password: configured in .env (VITE_DEMO_CLIENT_PASSWORD)
            </p>
            <button
              type="button"
              className="auth-demo-fill"
              onClick={() => {
                setEmail(demoEmail);
                setPassword(demoPassword);
              }}
            >
              Fill demo email &amp; password
            </button>
          </div>
        )}

        <button
          type="button"
          className="auth-guest-btn"
          onClick={onContinueAsGuest}
        >
          <Icon name="bag" />
          <span>Continue Shopping as Guest</span>
        </button>
      </div>
    </section>
  );
}
