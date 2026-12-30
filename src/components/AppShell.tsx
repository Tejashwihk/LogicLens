import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  CalendarClock,
  FlaskConical,
  GraduationCap,
  Home,
  LayoutGrid,
  LogOut,
  Menu,
  ScanSearch,
  Sparkles,
  TrendingUp,
  User,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useLogicLens } from '@/context/LogicLensContext';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'My Logic Space', to: '/dashboard', icon: LayoutGrid },
  { label: 'Investigate My Code', to: '/investigate', icon: ScanSearch },
  { label: 'Learning Academy', to: '/academy', icon: GraduationCap },
  { label: 'Weekly Challenge', to: '/challenge', icon: CalendarClock },
  { label: 'Logic Lab', to: '/lab', icon: FlaskConical },
  { label: 'My Progress', to: '/progress', icon: TrendingUp },
  { label: 'My Profile', to: '/profile', icon: User },
];

function isActive(pathname: string, to: string): boolean {
  if (to === '/') return pathname === '/';
  return pathname === to || pathname.startsWith(`${to}/`);
}

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { profile, notifications, markNotificationRead, markAllNotificationsRead, signOut } =
    useLogicLens();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const initial = (profile.name.trim()[0] || 'U').toUpperCase();

  const handleSignOut = () => {
    signOut();
    navigate('/login');
  };

  const SidebarContent = (onNavigate?: () => void) => (
    <div className="flex h-full flex-col">
      {/* Brand + Notifications Bell */}
      <div className="relative flex items-center justify-between gap-2">
        <Link to="/" onClick={onNavigate}>
          <BrandLogo />
        </Link>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setNotifOpen((v) => !v)}
            aria-label="Notifications"
            className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-white text-slate-600 transition hover:bg-violet-50 hover:text-violet-700"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-violet-600 px-1 text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>
          {onNavigate && (
            <button
              type="button"
              onClick={onNavigate}
              aria-label="Close menu"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-violet-50 lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Notifications Popover */}
        {notifOpen && (
          <div className="absolute left-0 top-12 z-50 w-72 animate-fadeUp rounded-2xl border border-violet-200/80 bg-white p-3.5 shadow-2xl">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
                Notifications
              </p>
              {unreadCount > 0 ? (
                <button
                  type="button"
                  onClick={markAllNotificationsRead}
                  className="text-[11px] font-semibold text-violet-600 hover:underline"
                >
                  {unreadCount} new
                </button>
              ) : (
                <span className="text-[11px] text-muted-foreground">All read</span>
              )}
            </div>
            <div className="space-y-1.5">
              {notifications.map((n) => (
                <Link
                  key={n.id}
                  to={n.targetUrl}
                  onClick={() => {
                    markNotificationRead(n.id);
                    setNotifOpen(false);
                    onNavigate?.();
                  }}
                  className={cn(
                    'block rounded-xl p-2.5 transition hover:bg-violet-50',
                    !n.read && 'bg-violet-50/60'
                  )}
                >
                  <div className="flex items-start gap-2">
                    <span
                      className={cn(
                        'mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full',
                        n.read ? 'bg-slate-300' : 'bg-violet-600'
                      )}
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900">{n.title}</p>
                      <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                        {n.description}
                      </p>
                      <p className="mt-1 font-mono text-[10px] font-medium uppercase text-slate-400">
                        {n.dateLabel}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Primary Gradient CTA */}
      <Link
        to="/investigate"
        onClick={onNavigate}
        className="btn-gradient mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold"
      >
        <Sparkles className="h-4 w-4" />
        New investigation
      </Link>

      {/* Nav Links */}
      <nav className="no-scrollbar mt-5 flex-1 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const active = isActive(pathname, item.to);
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={onNavigate}
              className={cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition',
                active
                  ? 'bg-violet-50 text-violet-700'
                  : 'text-slate-600 hover:bg-violet-50/60 hover:text-slate-900'
              )}
            >
              <Icon className={cn('h-[18px] w-[18px]', active ? 'text-violet-600' : 'text-slate-400')} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* User Footer Card */}
      <div className="mt-4 flex items-center gap-2.5 rounded-2xl border border-border bg-white p-2.5">
        <Link
          to="/profile"
          onClick={onNavigate}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-50 text-sm font-bold text-violet-700"
        >
          {initial}
        </Link>
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-bold text-slate-900">{profile.name}</p>
          <p className="truncate text-[11px] text-muted-foreground">{profile.email}</p>
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          title="Sign out"
          aria-label="Sign out"
          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-violet-50 hover:text-slate-700"
        >
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[264px] border-r border-violet-200/60 bg-white px-4 py-5 lg:block">
        {SidebarContent()}
      </aside>

      {/* Mobile Top Bar */}
      <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-violet-200/50 bg-white/80 px-4 py-3 backdrop-blur-xl lg:hidden">
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open menu"
          className="rounded-xl p-1.5 text-slate-700 hover:bg-violet-50"
        >
          <Menu className="h-5 w-5" />
        </button>
        <Link to="/dashboard">
          <BrandLogo compact />
        </Link>
      </header>

      {/* Mobile Slide-Over Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-slate-900/40 backdrop-blur-sm lg:hidden"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div className="h-full w-72 max-w-[82vw] bg-white p-4 shadow-2xl">
            {SidebarContent(() => setDrawerOpen(false))}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="lg:pl-[264px]">
        <div className="mx-auto w-full max-w-6xl px-4 py-6 md:px-8 md:py-9">
          <div key={pathname} className="animate-fadeUp">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};
