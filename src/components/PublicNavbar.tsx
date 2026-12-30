import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useLogicLens } from '@/context/LogicLensContext';

const ANCHOR_LINKS = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Thinking Mirror', href: '#minds' },
  { label: 'Features', href: '#features' },
  { label: 'Logic Lab', href: '#lab' },
];

export const PublicNavbar: React.FC = () => {
  const { isAuthenticated } = useLogicLens();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-3 z-30 mx-auto w-full max-w-6xl px-4">
      <div className="glass flex items-center justify-between rounded-2xl px-4 py-2.5 shadow-sm">
        <Link to="/">
          <BrandLogo />
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {ANCHOR_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition hover:text-violet-700"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                className="rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-violet-50 hover:text-violet-700"
              >
                Dashboard
              </Link>
              <Link
                to="/investigate"
                className="btn-gradient rounded-xl px-4 py-2 text-sm font-semibold"
              >
                Investigate
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-violet-50 hover:text-violet-700"
              >
                Sign in
              </Link>
              <Link
                to="/register"
                className="btn-gradient rounded-xl px-4 py-2 text-sm font-semibold"
              >
                Start free
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="rounded-xl p-2 text-slate-700 hover:bg-violet-50 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="glass mt-2 animate-fadeUp rounded-2xl p-4 shadow-lg md:hidden">
          <div className="flex flex-col gap-1">
            {ANCHOR_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-violet-50"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-3 flex flex-col gap-2 border-t border-border pt-3">
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                onClick={() => setOpen(false)}
                className="btn-gradient rounded-xl px-4 py-2.5 text-center text-sm font-semibold"
              >
                Open My Logic Space
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-border bg-white px-4 py-2.5 text-center text-sm font-semibold text-slate-700"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  onClick={() => setOpen(false)}
                  className="btn-gradient rounded-xl px-4 py-2.5 text-center text-sm font-semibold"
                >
                  Start free
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
