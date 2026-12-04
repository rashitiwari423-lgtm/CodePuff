import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function AuthField({
  id,
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  icon: Icon,
  autoComplete,
  error,
  required = true,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword && showPassword ? 'text' : type;

  return (
    <div className="flex flex-col gap-1">
      <label
        htmlFor={id}
        className="pl-1 text-xs font-extrabold tracking-wide text-[#5B3E82]"
      >
        {label}
      </label>

      <div
        className={`flex items-center gap-2.5 rounded-2xl border-2 bg-[#FFFDFB] px-3.5 py-2.5 transition-colors duration-150 focus-within:bg-white ${
          error
            ? 'border-[#EC549D] ring-2 ring-[#FFC7E1]/60'
            : 'border-[#E6D8FA] focus-within:border-[#EC549D] focus-within:ring-2 focus-within:ring-[#FFC7E1]/50'
        }`}
      >
        {Icon && (
          <Icon
            className="h-4 w-4 shrink-0 text-[#8D72AE]"
            strokeWidth={2.3}
            aria-hidden="true"
          />
        )}

        <input
          id={id}
          type={inputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required={required}
          className="w-full bg-transparent text-sm font-bold text-[#45315D] placeholder:font-semibold placeholder:text-[#B39FD0] focus:outline-none"
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="cursor-pointer rounded-lg p-0.5 text-[#8D72AE] transition-colors hover:text-[#5B3E82]"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </button>
        )}
      </div>

      {error && (
        <p className="pl-1 text-[11px] font-bold text-[#C8377B]">{error}</p>
      )}
    </div>
  );
}
