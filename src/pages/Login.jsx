import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../firebase';

export default function Login() {
  const navigate = useNavigate();
  const [step, setStep] = useState('email');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStep('password');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    signInWithEmailAndPassword(auth, email, password)
      .then(() => navigate('/home'))
      .catch((err) => { setError(err.message); setLoading(false); });
  };

  const handleGoogleLogin = () => {
    setError('');
    setLoading(true);
    signInWithPopup(auth, googleProvider)
      .then(() => navigate('/home'))
      .catch((err) => { setError(err.message); setLoading(false); });
  };

  return (
    <>
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-screen" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC8mXNIe7pw_KkOQIs8prp6S_u62CSn9sv15Urqe_gYB2dF1cfOenpG2LyhN31awXWuunw0YB2HciWUASWl6IX4P3RLYw7UI3zBcoPE8HM5KVo4akyy-kfKwEvO7Y9CWDKJI-gbG51-5VhTf337K8YPhHEWpTzcux8ES5b37gSsYQTqZx6ZV_-UtSkJchPEkVKhCb6IBxOSlpJ8LeK7Jko9UdCvFZvWQ0R6umhRa8DvnhDVrsWs0CMhIxpBhZV1v_2NAFMnKMalV_IN')" }}></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-surface via-surface/90 to-surface-container-low/60"></div>
        <div className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-primary-dim/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-secondary/10 rounded-full blur-[100px] pointer-events-none"></div>
      </div>
      <main className="relative z-10 w-full max-w-[480px] px-6 py-12 mx-auto min-h-screen flex items-center justify-center">
        <div className="glass-card rounded-xl p-8 sm:p-12 flex flex-col items-center w-full">
          <div className="text-3xl font-black tracking-tighter bg-gradient-to-r from-violet-500 to-cyan-400 bg-clip-text text-transparent mb-8">GKEE</div>
          <div className="w-full text-center mb-10">
            <h1 className="font-headline text-3xl font-bold tracking-tight text-on-surface mb-3">
              {step === 'email' ? 'Welcome Back' : 'Enter Password'}
            </h1>
            <p className="text-on-surface-variant text-base">
              {step === 'email' ? 'Sign in to your GKEE account.' : `Signing in as ${email}`}
            </p>
          </div>
          {error && <p className="text-error text-sm text-center mb-4 bg-error/10 py-2 px-4 rounded-lg border border-error/20 w-full">{error}</p>}
          {step === 'email' ? (
            <form onSubmit={handleEmailSubmit} className="w-full flex flex-col gap-6">
              <div className="w-full relative">
                <label className="font-label text-xs uppercase tracking-[0.1em] text-on-surface-variant font-medium mb-2 block pl-1" htmlFor="login-email">Email Address</label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-secondary transition-colors">mail</span>
                  <input value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" className="w-full h-14 bg-surface-container-highest text-on-surface pl-12 pr-4 rounded-lg border border-outline-variant/20 focus:border-secondary focus:ring-1 focus:ring-secondary focus:bg-surface transition-all outline-none" id="login-email" placeholder="you@example.com" required type="email" />
                </div>
              </div>
              <button className="w-full h-14 rounded-full bg-gradient-to-r from-primary-dim to-secondary text-surface-container-lowest font-bold text-lg hover:shadow-[0_0_25px_rgba(0,227,253,0.4)] transition-all duration-300 flex items-center justify-center gap-2 group" type="submit">
                Continue
                <span className="material-symbols-outlined transition-transform duration-300 group-hover:translate-x-1">arrow_forward</span>
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="w-full flex flex-col gap-6">
              <div className="w-full relative">
                <div className="absolute inset-0 bg-surface-container-highest rounded-lg opacity-50 pointer-events-none"></div>
                <div className="relative flex items-center justify-between p-4 rounded-lg border border-outline-variant/10">
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-xs uppercase tracking-[0.1em] text-on-surface-variant font-medium">Email Address</span>
                    <span className="text-on-surface font-medium">{email}</span>
                  </div>
                  <button type="button" onClick={() => setStep('email')} className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary-dim hover:text-secondary transition-colors">
                    <span className="material-symbols-outlined">edit</span>
                  </button>
                </div>
              </div>
              <div className="w-full relative">
                <label className="font-label text-xs uppercase tracking-[0.1em] text-on-surface-variant font-medium mb-2 block pl-1" htmlFor="login-password">Password</label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-secondary transition-colors">lock</span>
                  <input value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" autoFocus className="w-full h-14 bg-surface-container-highest text-on-surface pl-12 pr-4 rounded-lg border border-outline-variant/20 focus:border-secondary focus:ring-1 focus:ring-secondary focus:bg-surface transition-all outline-none" id="login-password" placeholder="Enter password" required type="password" />
                </div>
              </div>
              <button disabled={loading} className="w-full h-14 rounded-full bg-gradient-to-r from-primary-dim to-secondary text-surface-container-lowest font-bold text-lg hover:shadow-[0_0_25px_rgba(0,227,253,0.4)] transition-all duration-300 flex items-center justify-center gap-2 group disabled:opacity-50" type="submit">
                {loading ? 'Signing in...' : 'Sign In'}
                <span className="material-symbols-outlined transition-transform duration-300 group-hover:translate-x-1">arrow_forward</span>
              </button>
            </form>
          )}
          <div className="flex items-center gap-4 w-full my-8">
            <div className="flex-grow h-[1px] bg-outline-variant/30"></div>
            <span className="text-xs font-label text-on-surface-variant uppercase tracking-widest">Or</span>
            <div className="flex-grow h-[1px] bg-outline-variant/30"></div>
          </div>
          <button onClick={handleGoogleLogin} type="button" className="w-full h-14 rounded-full glass-panel border border-outline-variant/20 hover:border-secondary/30 text-on-surface font-medium flex items-center justify-center gap-3 hover:bg-surface-variant/60 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,227,253,0.15)]">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"></path></svg>
            Continue with Google
          </button>
          <div className="mt-8 text-center">
            <Link className="inline-flex items-center justify-center gap-2 text-on-surface-variant hover:text-secondary transition-colors text-sm font-medium" to="/home">
              <span className="material-symbols-outlined text-[18px]">arrow_back</span>
              Return to Shop
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
