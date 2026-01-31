import { useState } from 'react';
import Input from '../shared/Input';
import type { Mode, UserFormProps, Values } from '../../utils/util.type';
import { validate } from '../../utils/util.function';
import axiosInstance from '../../utils/axiosInstance';
import type { AxiosResponse } from 'axios';

export default function UserForm({
  mode,
  handleMode,
  onSuccess,
}: UserFormProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>(
    {},
  );
  const [touched, setTouched] = useState<
    Partial<Record<keyof Values, boolean>>
  >({});
  const [values, setValues] = useState<Values>({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    phone: '',
    confirmationCode: '',
  });
  const handleChange = (step: Mode, field: keyof Values, value: string) => {
    setError(null);
    setErrors({});
    setValues((prev) => ({ ...prev, [field]: value }));
    setTouched((prev) => ({ ...prev, [field]: true }));
    const newErrors = validate(
      step,
      { ...values, [field]: value },
      field,
      value,
    );
    console.log('handleChange', step, field, value, newErrors);
    setErrors(newErrors);
  };

  async function handleSubmit() {
    try {
      setLoading(true);
      let newErrors;
      setError(null);

      setErrors({});
      if (mode === 'signin') {
        newErrors = validate('signin', values);
      } else {
        newErrors = validate('signup', values);
      }
      // mark all fields as touched
      setTouched(
        Object.keys(values).reduce((acc, key) => ({ ...acc, [key]: true }), {}),
      );
      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        setLoading(false);
        return;
      }
      const endpoint = mode === 'signup' ? '/auth/register' : '/auth/login';
      const { email, password, firstName, lastName, phone } = values;
      const auth: AxiosResponse<any> = await axiosInstance.post(
        endpoint,
        mode === 'signin'
          ? {
              email,
              password,
            }
          : {
              name: `${firstName}:${lastName}:${phone}`,
              email,
              password,
            },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        },
      );
      console.log(auth);
      if (mode === 'signin') {
        localStorage.setItem('email', email);
        localStorage.setItem('auth', JSON.stringify(auth?.data?.data));
        onSuccess();
        setSuccess(true);
      } else {
        handleMode('signin');
        setLoading(false);
      }
    } catch (error: any) {
      if (error.message.includes('getaddrinfo ENOTFOUND')) {
        setError('Please check your internet connection.');
      } else {
        setError(error.message);
      }
      setLoading(false);
    }
  }

  if (success) {
    return (
      <p className="text-green-600 font-medium text-center">
        ✅{' '}
        {mode === 'signup'
          ? 'Thank you! Your data has been submitted.'
          : 'Welcome back! You are signed in.'}
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {/* Mode Toggle */}
      <div className="text-md text-center text-gray-700">
        {mode === 'signup' ? (
          <>
            Already have an account?{' '}
            <button
              type="button"
              onClick={() => handleMode('signin')}
              className="text-blue-600 hover:underline cursor-pointer"
            >
              Sign in
            </button>
          </>
        ) : (
          <>
            New here?{' '}
            <button
              type="button"
              onClick={() => handleMode('signup')}
              className="text-blue-600 hover:underline cursor-pointer"
            >
              Create an account
            </button>
          </>
        )}
      </div>

      {error && <p className="text-md text-red-600 text-center">{error}</p>}

      <div className="space-y-3">
        {mode === 'signup' && (
          <>
            <Input
              label="First Name"
              value={values.firstName}
              name="firstName"
              placeholder="First Name"
              onChange={(e) => {
                handleChange('signup', 'firstName', e.target.value);
              }}
              errors={errors}
              touched={touched}
              required
            />
            <Input
              label="Last Name"
              value={values.lastName}
              name="lastName"
              placeholder="Last Name"
              onChange={(e) => {
                handleChange('signup', 'lastName', e.target.value);
              }}
              errors={errors}
              touched={touched}
              required
            />
            <Input
              label="Phone Number"
              value={values.phone}
              name="phone"
              type="tel"
              placeholder="Phone Number"
              onChange={(e) => {
                handleChange('signup', 'phone', e.target.value);
              }}
              errors={errors}
              touched={touched}
              required
            />
          </>
        )}

        <Input
          label="Email Address"
          value={values.email}
          name="email"
          type="email"
          placeholder="Email Address"
          onChange={(e) => {
            handleChange(
              `${mode === 'signin' ? 'signin' : 'signup'}`,
              'email',
              e.target.value,
            );
          }}
          errors={errors}
          touched={touched}
          allowTogglePassword
          required
        />

        <Input
          label="Password"
          value={values.password}
          name="password"
          type="password"
          placeholder="Password"
          onChange={(e) => {
            handleChange(
              `${mode === 'signin' ? 'signin' : 'signup'}`,
              'password',
              e.target.value,
            );
          }}
          errors={errors}
          touched={touched}
          allowTogglePassword
          required
        />
        {mode == 'signup' && (
          <Input
            label="Confirm Password"
            name="confirmPassword"
            value={values.confirmPassword}
            type="password"
            placeholder="Confirm Password"
            onChange={(e) => {
              handleChange('signup', 'confirmPassword', e.target.value);
            }}
            errors={errors}
            touched={touched}
            allowTogglePassword
            required
          />
        )}

        {mode === 'signup' && (
          <label className="flex items-center gap-2 text-md text-gray-700">
            <input type="checkbox" name="consent" required />I consent to my
            data being collected
          </label>
        )}

        <button
          // type="submit"
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition cursor-pointer"
        >
          {loading ? (
            <div className="mx-auto my-2 h-4 w-4 animate-spin rounded-full border-2 border-gray-100 border-t-blue-600"></div>
          ) : mode === 'signup' ? (
            'Create Account'
          ) : (
            'Sign In'
          )}
        </button>
      </div>
      {/* {mode == 'confirm' && <>
      <ConfirmFlow handleMode/>
</>} */}
    </div>
  );
}
