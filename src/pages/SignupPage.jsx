import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, Lock, Mail, Sparkles, User } from 'lucide-react';
import AuthLayout from '../components/auth/AuthLayout';
import AuthScenePanel from '../components/auth/AuthScenePanel';
import AuthField from '../components/auth/AuthField';
import { STARTER_CHARACTERS } from '../components/auth/StarterCharacterIcons';
import GameButton from '../components/common/GameButton';
import { mapFirebaseAuthError, useAuth } from '../context/AuthContext';
import { isValidThemeId, resolveOnboardingRoute } from '../themes/themesConfig';

export default function SignupPage() {
  const navigate = useNavigate();
  const { isAuthenticated, authLoading, profile, signup } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [selectedCharacterId, setSelectedCharacterId] = useState('bunny');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!authLoading && isAuthenticated && !isSubmitting && profile) {
      navigate(resolveOnboardingRoute(profile), {
        replace: true,
      });
    }
  }, [authLoading, isAuthenticated, isSubmitting, profile, navigate]);

  const selectedCharacter =
    STARTER_CHARACTERS.find((c) => c.id === selectedCharacterId) ??
    STARTER_CHARACTERS[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please tell Pip your coder name first! 🌸');
      return;
    }

    if (!email.trim()) {
      setError('Please enter a valid email.');
      return;
    }

    if (password.length < 6) {
      setError('Your password needs to be a little stronger.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match yet. Check both fields! 💗');
      return;
    }

    setIsSubmitting(true);
    try {
      const createdProfile = await signup({
        name,
        email,
        password,
        character: selectedCharacterId,
      });
      navigate(
        isValidThemeId(createdProfile?.theme) ? '/' : '/choose-buddy',
        { replace: true }
      );
    } catch (err) {
      setError(mapFirebaseAuthError(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      scenePanel={
        <AuthScenePanel
          speechText={`Hi ${name.trim() || 'Coder'}! Pick your buddy! 🌸`}
          selectedCharacter={selectedCharacter}
        />
      }
    >
      <div className="mx-auto w-full max-w-md">
        <div className="mb-1 inline-flex items-center gap-1.5 rounded-full border border-[#D7ECFC] bg-[#DFF2FF] px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-[#36629B]">
          <Sparkles className="h-3 w-3" />
          New Adventurer
        </div>

        <h1 className="mt-1.5 font-[var(--font-display)] text-3xl font-bold tracking-tight text-[#45315D]">
          Create Your Coder! 🌸
        </h1>
        <p className="mt-0.5 text-sm font-bold text-[#7D639B]">
          Your adventure starts here.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3">
          <AuthField
            id="signup-name"
            label="Name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Aria"
            icon={User}
            autoComplete="name"
          />

          <AuthField
            id="signup-email"
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="aria@codepuff.dev"
            icon={Mail}
            autoComplete="email"
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <AuthField
              id="signup-password"
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create password"
              icon={Lock}
              autoComplete="new-password"
            />

            <AuthField
              id="signup-confirm-password"
              label="Confirm Password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm password"
              icon={Lock}
              autoComplete="new-password"
            />
          </div>

          {/* 4 Cute Starter Characters */}
          <div className="pt-1">
            <p className="mb-2 pl-1 text-xs font-extrabold tracking-wide text-[#5B3E82]">
              Choose Your Starter Character
            </p>
            <div className="grid grid-cols-4 gap-2.5">
              {STARTER_CHARACTERS.map((char) => {
                const isSelected = char.id === selectedCharacterId;
                const CharIcon = char.Icon;
                return (
                  <button
                    key={char.id}
                    type="button"
                    onClick={() => setSelectedCharacterId(char.id)}
                    aria-pressed={isSelected}
                    className={`group relative flex cursor-pointer flex-col items-center rounded-2xl border-2 px-2 py-2 transition-all duration-150 ${
                      isSelected
                        ? 'border-[#EC549D] bg-[#FFE6F1] shadow-[0_0_16px_rgba(236,84,157,0.35)] ring-2 ring-[#F472B6]/35'
                        : 'border-[#E6D8FA] bg-[#FFF9F3] hover:border-[#C7A6F5] hover:bg-[#F6F1FF]'
                    }`}
                  >
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-[#EC549D] text-white shadow-xs"
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                    )}
                    <CharIcon className="h-11 w-11 transition-transform duration-150 group-hover:scale-105" />
                    <span
                      className={`mt-1 font-[var(--font-display)] text-xs font-bold ${
                        isSelected ? 'text-[#B82D6F]' : 'text-[#5B3E82]'
                      }`}
                    >
                      {char.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {error && (
            <p className="rounded-2xl border border-[#F4B3D1] bg-[#FFE6F1] px-3.5 py-2 text-xs font-bold text-[#B82D6F]">
              {error}
            </p>
          )}

          <div className="pt-1.5">
            <GameButton
              type="submit"
              variant="primary"
              size="md"
              disabled={isSubmitting}
              className="w-full py-3 text-base"
            >
              <span>
                {isSubmitting ? 'Creating Coder...' : 'Start My Adventure'}
              </span>
            </GameButton>
          </div>
        </form>

        <p className="mt-4 text-center text-sm font-bold text-[#7D639B]">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-extrabold text-[#EC549D] underline decoration-[#FFC7E1] decoration-2 underline-offset-4 transition-colors hover:text-[#C8377B]"
          >
            Log In
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
