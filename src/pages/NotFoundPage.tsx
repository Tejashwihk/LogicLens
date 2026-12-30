import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <p className="font-heading text-7xl font-bold text-gradient">404</p>
      <p className="mt-3 text-base text-slate-600">The page you are looking for does not exist.</p>
      <div className="mt-6 flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="rounded-xl border border-border bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-violet-50"
        >
          Go back
        </button>
        <Link to="/" className="btn-gradient rounded-xl px-5 py-2.5 text-sm font-semibold">
          Start over
        </Link>
      </div>
    </div>
  );
};
