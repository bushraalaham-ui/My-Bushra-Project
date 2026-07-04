import React from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { AuthInput } from "./AuthInput";

export function PasswordField({
  value,
  onChange,
  showPassword,
  setShowPassword,
  placeholder,
  disabled,
  name = "password"
}) {
  return (
    <div className="relative">
      <AuthInput
        icon={Lock}
        type={showPassword ? "text" : "password"}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
      />

      <button
        type="button"
        onClick={() => setShowPassword(prev => !prev)}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#25527E] z-20"
      >
        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );
}