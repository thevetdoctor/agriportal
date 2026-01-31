import { useState } from 'react';
import type { Props } from '../../utils/util.type';
import ErrorMessage from './Error';

export default function Input({
  // label,
  name,
  value,
  type = 'text',
  required,
  placeholder,
  onChange,
  errors,
  touched,
  disabled,
  allowTogglePassword = false,
}: Props) {
  const [showPassword] = useState(false);
  const isPassword = type === 'password';

  return (
    <div className="mb-4">
      <label className="block text-md font-medium text-gray-700 mb-1">
        {/* {label} */}
      </label>
      <div className="flex center rounded">
        <input
          name={name}
          value={value}
          type={
            isPassword && allowTogglePassword
              ? showPassword
                ? 'text'
                : 'password'
              : type
          }
          required={required}
          placeholder={placeholder}
          onChange={onChange}
          disabled={disabled}
          className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
        />
        {/* {isPassword && allowTogglePassword && (
          <button
            type="button"
            onClick={() => setShowPassword((p) => !p)}
            className="absolute right-1 top-1/2 -translate-y-1/2 text-gray-400"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? '🙈' : '👁️'}
          </button>
        )} */}
      </div>
      <ErrorMessage
        id={`${name}-error`}
        message={errors[name]}
        touched={touched[name]}
      />
    </div>
  );
}
