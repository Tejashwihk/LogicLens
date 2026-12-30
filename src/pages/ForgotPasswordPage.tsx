import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { KeyRound, CheckCircle2 } from 'lucide-react';

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-300/50">
            <KeyRound className="h-7 w-7" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Reset password</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Enter your email to receive a reset link
          </p>
        </div>

        <div className="glass rounded-3xl p-8 shadow-xl">
          {sent ? (
            <div className="text-center">
              <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-emerald-600" />
              <p className="text-sm font-semibold text-slate-900">Reset link sent (demo)</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Check {email} for password reset instructions.
              </p>
              <Link
                to="/login"
                className="btn-gradient mt-5 inline-flex h-11 items-center rounded-xl px-5 text-sm font-semibold"
              >
                Back to log in
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-900">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="h-12 w-full rounded-xl border border-input bg-white px-4 text-sm outline-none focus:border-violet-500"
                />
              </div>
              <button type="submit" className="btn-gradient h-12 w-full rounded-xl text-sm font-semibold">
                Send reset link
              </button>
              <div className="text-center">
                <Link to="/login" className="text-sm font-medium text-violet-600 hover:underline">
                  Back to log in
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
