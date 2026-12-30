import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, RotateCcw, User } from 'lucide-react';
import { useLogicLens } from '@/context/LogicLensContext';
import { ExperienceLevel, ProgrammingLanguage } from '@/types';
import { PageHeader } from '@/components/ui';

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const {
    profile,
    investigations,
    logicScore,
    practiceAnswerCount,
    updateProfile,
    signOut,
    resetDemoState,
  } = useLogicLens();

  const [name, setName] = useState(profile.name);
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>(profile.experienceLevel);
  const [preferredLanguage, setPreferredLanguage] = useState<ProgrammingLanguage>(
    profile.preferredLanguage
  );
  const [learningGoal, setLearningGoal] = useState(profile.learningGoal);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: name.trim() || profile.name,
      experienceLevel,
      preferredLanguage,
      learningGoal: learningGoal.trim(),
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="My profile"
        title="How LogicLens should talk to you."
        subtitle="Personalise your language defaults, experience level, and learning objective."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
        <form
          onSubmit={handleSave}
          className="glow-soft space-y-5 rounded-3xl border border-border bg-white p-6"
        >
          <div className="flex items-center gap-3 border-b border-border pb-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-violet-700">
              <User className="h-6 w-6" />
            </span>
            <div>
              <p className="text-sm font-bold text-slate-900">{profile.email}</p>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-700">
                Signed in
              </span>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-800">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-11 w-full rounded-xl border border-input bg-white px-4 text-sm outline-none focus:border-violet-500"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-800">
                Experience level
              </label>
              <select
                value={experienceLevel}
                onChange={(e) => setExperienceLevel(e.target.value as ExperienceLevel)}
                className="h-11 w-full rounded-xl border border-input bg-white px-3 text-sm outline-none focus:border-violet-500"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-800">
                Preferred language
              </label>
              <select
                value={preferredLanguage}
                onChange={(e) => setPreferredLanguage(e.target.value as ProgrammingLanguage)}
                className="h-11 w-full rounded-xl border border-input bg-white px-3 text-sm outline-none focus:border-violet-500"
              >
                <option value="Python">Python</option>
                <option value="C">C</option>
                <option value="Java">Java</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-800">
              Learning goal
            </label>
            <textarea
              rows={3}
              value={learningGoal}
              onChange={(e) => setLearningGoal(e.target.value)}
              placeholder="e.g. Prepare for a software engineering job"
              className="w-full rounded-xl border border-input bg-white p-3.5 text-sm outline-none focus:border-violet-500"
            />
          </div>

          <button
            type="submit"
            className="btn-gradient h-11 rounded-xl px-6 text-sm font-semibold"
          >
            Save profile
          </button>
        </form>

        <div className="space-y-5">
          <div className="glow-soft rounded-3xl border border-border bg-white p-6">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-900">
              Your record
            </h2>
            <div className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Investigations</span>
                <span className="font-bold text-slate-900">{investigations.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Challenge answers</span>
                <span className="font-bold text-slate-900">{practiceAnswerCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Logic score</span>
                <span className="font-bold text-violet-700">{logicScore}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Streak</span>
                <span className="font-bold text-slate-900">{profile.streakDays}d</span>
              </div>
            </div>
          </div>

          <div className="glow-soft space-y-3 rounded-3xl border border-border bg-white p-6">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-900">
              Session
            </h2>
            <p className="text-xs text-muted-foreground">
              Your analyses, misconceptions and answers are private to your account.
            </p>
            <button
              type="button"
              onClick={() => {
                signOut();
                navigate('/login');
              }}
              className="flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-border bg-white text-xs font-semibold text-slate-800 hover:bg-violet-50"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </button>
            <button
              type="button"
              onClick={resetDemoState}
              className="flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50/60 text-xs font-semibold text-rose-700 hover:bg-rose-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset local progress
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
