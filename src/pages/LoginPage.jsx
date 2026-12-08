import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { sendPasswordResetEmail } from 'firebase/auth';
import { Lock, Mail, Sparkles } from 'lucide-react';
import AuthLayout from '../components/auth/AuthLayout';
import AuthScenePanel from '../components/auth/AuthScenePanel';
import AuthField from '../components/auth/AuthField';
import GameButton from '../components/common/GameButton';
import { auth } from '../firebase/firebase';
import { mapFirebaseAuthError, useAuth } from '../context/AuthContext';
import { isValidThemeId } from '../themes/themesConfig';

function GoogleLogoIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.5 14.6 2.6 12 2.6 6.8 2.6 2.6 6.8 2.6 12s4.2 9.4 9.4 9.4c5.4 0 9-3.8 9-9.1 0-.6-.1-1.1-.2-1.6H12Z"
      />
      <path
        fill="#34A853"
        d="M3.7 7.6l3.2 2.3C7.7 7.7 9.7 6 12 6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.5 14.6 2.6 12 2.6c-3.7 0-6.9 2.1-8.3 5Z"
      />
      <path
        fill="#FBBC05"
        d="M12 21.4c2.5 0 4.7-.8 6.3-2.3l-2.9-2.4c-.8.6-1.9 1-3.4 1-2.6 0-4.9-1.8-5.7-4.2l-3.2 2.5c1.5 3.2 4.9 5.4 8.9 5.4Z"
      />
      <path
        fill="#4285F4"
        d="M20.8 12.3c0-.6-.1-1.1-.2-1.6H12v3.9h5.5c-.3 1.4-1.1 2.4-2.1 3.1l2.9 2.4c1.7-1.6 2.5-4 2.5-7.8Z"
      />
    </svg>
  );
}

export default function LoginPage() {
  const navigate = useNavigate();
  const { isAuthenticated, authLoading, profile, login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!authLoading && isAuthenticated && !isSubmitting && profile) {
      navigate(isValidThemeId(profile.theme) ? '/' : '/choose-theme', {
        replace: true,
      });
    }
  }, [authLoading, isAuthenticated, isSubmitting, profile, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setNotice('');

    if (!email.trim()) {
      setError('Please enter a valid email.');
      return;
    }
    if (!password) {
      setError('Please enter your password to continue. 💗');
      return;
    }

    setIsSubmitting(true);
    try {
      const loggedInProfile = await login({ email, password });
      navigate(
        isValidThemeId(loggedInProfile?.theme) ? '/' : '/choose-theme',
        { replace: true }
      );
    } catch (err) {
      setError(mapFirebaseAuthError(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleInfo = () => {
    setError('');
    setNotice(
      'Google sign-in is coming soon! Please log in with Email & Password above. 🌸'
    );
  };

  const handleForgotPassword = async () => {
    setError('');
    setNotice('');
    if (!email.trim()) {
      setError('Enter your email above first so Pip can send your reset link! 🌸');
      return;
    }
    try {
      await sendPasswordResetEmail(auth, email.trim());
      setNotice('Pip sent a password reset scroll to your inbox! 🌸');
    } catch (err) {
      setError(mapFirebaseAuthError(err));
    }
  };

  return (
    <AuthLayout
      scenePanel={<AuthScenePanel speechText="Welcome back, Coder! 💗" />}
    >
      <div className="mx-auto w-full max-w-md">
        <div className="mb-1 inline-flex items-center gap-1.5 rounded-full border border-[#F4B3D1] bg-[#FFE6F1] px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-[#B82D6F]">
          <Sparkles className="h-3 w-3" />
          Puffland Gate
        </div>

        <h1 className="mt-2 font-[var(--font-display)] text-3xl font-bold tracking-tight text-[#45315D] md:text-[2rem]">
          Welcome Back!
        </h1>
        <p className="mt-1 text-sm font-bold text-[#7D639B]">
          Your Puffland adventure is waiting.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <AuthField
            id="login-email"
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="aria@codepuff.dev"
            icon={Mail}
            autoComplete="email"
          />

          <AuthField
            id="login-password"
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your secret spell"
            icon={Lock}
            autoComplete="current-password"
          />

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleForgotPassword}
              className="cursor-pointer text-xs font-extrabold text-[#7D5AA6] transition-colors hover:text-[#EC549D]"
            >
              Forgot Password?
            </button>
          </div>

          {error && (
            <p className="rounded-2xl border border-[#F4B3D1] bg-[#FFE6F1] px-3.5 py-2 text-xs font-bold text-[#B82D6F]">
              {error}
            </p>
          )}

          {notice && (
            <p className="rounded-2xl border border-[#B8DEF9] bg-[#DFF2FF] px-3.5 py-2 text-xs font-bold text-[#36629B]">
              {notice}
            </p>
          )}

          <div className="space-y-3 pt-1">
            <GameButton
              type="submit"
              variant="primary"
              size="md"
              disabled={isSubmitting}
              className="w-full py-3 text-base"
            >
              <span>
                {isSubmitting
                  ? 'Pip is checking your account... 🐰'
                  : 'Enter Puffland'}
              </span>
            </GameButton>

            <GameButton
              type="button"
              variant="secondary"
              size="md"
              onClick={handleGoogleInfo}
              className="w-full py-2.5 text-sm"
            >
              <GoogleLogoIcon />
              <span>Continue with Google</span>
            </GameButton>
          </div>
        </form>

        <p className="mt-6 text-center text-sm font-bold text-[#7D639B]">
          New to Puffland?{' '}
          <Link
            to="/signup"
            className="font-extrabold text-[#EC549D] underline decoration-[#FFC7E1] decoration-2 underline-offset-4 transition-colors hover:text-[#C8377B]"
          >
            Create Account
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
