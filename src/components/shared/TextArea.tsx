import type { TextareaProps } from '../../utils/util.type';
import type { ChangeEventHandler } from 'react';
import ErrorMessage from './Error';

export default function Textarea({
  label,
  name,
  value,
  placeholder,
  required = false,
  rows = 4,
  errors,
  touched,
  onChange,
}: TextareaProps) {
  return (
    <div className="mb-4">
      <label
        htmlFor={name}
        className="block text-md font-medium text-gray-700 mb-1"
      >
        {label}
        {required && <span className="text-red-500"> *</span>}
      </label>
      <textarea
        id={name}
        name={name}
        value={value}
        rows={rows}
        placeholder={placeholder}
        onChange={
          onChange as unknown as ChangeEventHandler<HTMLTextAreaElement>
        }
        required={required}
        className="
          w-full
          rounded-lg
          border
          border-gray-300
          px-3
          py-2
          text-md
          focus:outline-none
          focus:ring-1
          focus:ring-black
          focus:border-black
        "
      />

      <ErrorMessage
        id={`${name}-error`}
        message={errors[name]}
        touched={touched[name]}
      />
    </div>
  );
}
