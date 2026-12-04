import React, { useEffect, useState } from 'react';
import { Check, User, X } from 'lucide-react';
import { STARTER_CHARACTERS } from '../auth/StarterCharacterIcons';
import GameButton from '../common/GameButton';

export default function EditProfileModal({
  isOpen,
  initialName = '',
  initialCharacter = 'bunny',
  onClose,
  onSave,
}) {
  const [name, setName] = useState(initialName);
  const [character, setCharacter] = useState(initialCharacter);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setName(initialName);
      setCharacter(initialCharacter);
      setError('');
    }
  }, [isOpen, initialName, initialCharacter]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your coder name! 🌸');
      return;
    }
    setIsSaving(true);
    setError('');
    try {
      await onSave({ name: name.trim(), character });
      onClose();
    } catch {
      setError('Could not save profile right now. Please try again! 💗');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-profile-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#332248]/45 p-4 backdrop-blur-xs"
    >
      <div className="relative w-full max-w-md rounded-[2rem] border-3 border-[#F3B3D2] bg-[#FFFDF9] p-6 shadow-[0_20px_50px_-10px_rgba(51,34,72,0.35)]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close edit profile"
          className="absolute top-4 right-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-2 border-[#E6D8FA] bg-[#FFF9F3] text-[#5B3E82] hover:bg-[#FFE3F0] hover:text-[#B82D6F]"
        >
          <X className="h-4 w-4" />
        </button>

        <h2
          id="edit-profile-title"
          className="font-[var(--font-display)] text-xl font-bold text-[#45315D]"
        >
          ✏️ Edit Profile
        </h2>
        <p className="mt-0.5 text-xs font-bold text-[#7D639B]">
          Update your coder name and adventure companion!
        </p>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="edit-profile-name"
              className="pl-1 text-xs font-extrabold text-[#5B3E82]"
            >
              Display Name
            </label>
            <div className="flex items-center gap-2 rounded-2xl border-2 border-[#E6D8FA] bg-white px-3.5 py-2.5 focus-within:border-[#EC549D]">
              <User className="h-4 w-4 text-[#8D72AE]" />
              <input
                id="edit-profile-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your coder name"
                className="w-full bg-transparent text-sm font-bold text-[#45315D] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <p className="mb-2 pl-1 text-xs font-extrabold text-[#5B3E82]">
              Character
            </p>
            <div className="grid grid-cols-4 gap-2.5">
              {STARTER_CHARACTERS.map((char) => {
                const isSelected = char.id === character;
                const CharIcon = char.Icon;
                return (
                  <button
                    key={char.id}
                    type="button"
                    onClick={() => setCharacter(char.id)}
                    className={`relative flex cursor-pointer flex-col items-center rounded-2xl border-2 px-2 py-2 transition-all duration-150 ${
                      isSelected
                        ? 'border-[#EC549D] bg-[#FFE6F1] shadow-[0_0_14px_rgba(236,84,157,0.3)] ring-2 ring-[#F472B6]/30'
                        : 'border-[#E6D8FA] bg-[#FFF9F3] hover:border-[#C7A6F5]'
                    }`}
                  >
                    {isSelected && (
                      <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-[#EC549D] text-white">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                    )}
                    <CharIcon className="h-11 w-11" />
                    <span className="mt-1 font-[var(--font-display)] text-xs font-bold text-[#45315D]">
                      {char.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {error && (
            <p className="rounded-2xl border border-[#F4B3D1] bg-[#FFE6F1] px-3 py-2 text-xs font-bold text-[#B82D6F]">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-1">
            <GameButton
              type="button"
              variant="secondary"
              size="sm"
              onClick={onClose}
            >
              Cancel
            </GameButton>
            <GameButton
              type="submit"
              variant="primary"
              size="sm"
              disabled={isSaving}
            >
              {isSaving ? 'Saving...' : 'Save Changes'}
            </GameButton>
          </div>
        </form>
      </div>
    </div>
  );
}
