import { useState } from 'react';
import UserForm from '../auth/UserForm';
import type { Mode } from '../../utils/util.type';

export default function LoginPage() {
  const [mode, setMode] = useState<Mode>('signup');

  return (
    <div className="max-w-xl mx-auto w-full bg-white shadow-lg rounded-xl p-8">
      <h1 className="text-3xl font-bold text-center mb-10">AgriPortal</h1>

      <h2 className="text-xl font-bold mb-2">
        {mode === 'signup' ? 'Welcome 👋' : 'Welcome back 👋'}
      </h2>

      <p className="text-gray-600 mb-6">
        {mode === 'signup'
          ? 'Please provide your details to get started.'
          : 'Sign in to continue.'}
      </p>

      <UserForm
        mode={mode}
        handleMode={setMode}
        onSuccess={() => {
          window.location.href = '/dashboard';
        }}
      />
    </div>
  );
}
