import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  Achievement,
  ChallengeSubmission,
  ChapterProgress,
  CodeInvestigation,
  ConceptMastery,
  ConceptName,
  NotificationItem,
  ProgrammingLanguage,
  StudyMaterial,
  ToastMessage,
  UserProfile,
} from '@/types';
import {
  INITIAL_ACHIEVEMENTS,
  INITIAL_CONCEPTS,
  INITIAL_NOTIFICATIONS,
  WEEKLY_CHALLENGE,
} from '@/data/samples';
import { analyzeCodeSnippet } from '@/lib/analyzer';
import { generateId } from '@/lib/utils';

const STORAGE_KEY = 'logiclens_app_state_v1';

interface PersistedState {
  profile: UserProfile;
  investigations: CodeInvestigation[];
  concepts: ConceptMastery[];
  chapterProgress: Record<string, ChapterProgress>;
  challengeSubmissions: ChallengeSubmission[];
  studyMaterials: StudyMaterial[];
  completedLabIds: string[];
  achievements: Achievement[];
  notifications: NotificationItem[];
}

interface LogicLensContextValue extends PersistedState {
  isAuthenticated: boolean;
  toasts: ToastMessage[];
  logicScore: number;
  practiceAnswerCount: number;
  signIn: (email?: string, name?: string) => void;
  register: (payload: Partial<UserProfile>) => void;
  signOut: () => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  runInvestigation: (code: string, language: ProgrammingLanguage, title?: string) => CodeInvestigation;
  recordChapterExercise: (chapterId: string, passed: boolean, concept: ConceptName) => void;
  recordChapterQuiz: (chapterId: string, scorePercent: number, concept: ConceptName) => void;
  markChapterComplete: (chapterId: string, concept: ConceptName) => void;
  submitChallenge: (answers: Record<string, number>) => ChallengeSubmission;
  addStudyMaterial: (filename: string, sizeKB: number) => void;
  completeLabExercise: (labId: string, mode: 'predict' | 'find_mistake' | 'change_line') => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  notify: (title: string, description?: string, variant?: ToastMessage['variant']) => void;
  dismissToast: (id: string) => void;
  resetDemoState: () => void;
}

const LogicLensContext = createContext<LogicLensContextValue | null>(null);

function createInitialState(): PersistedState {
  return {
    profile: {
      id: 'user_demo',
      name: 'Alex Rivera',
      email: 'alex@example.com',
      experienceLevel: 'Beginner',
      preferredLanguage: 'Python',
      learningGoal: 'Build stronger debugging habits and master loops, arrays, and functions.',
      streakDays: 1,
      createdAt: new Date().toISOString(),
    },
    investigations: [],
    concepts: INITIAL_CONCEPTS,
    chapterProgress: {},
    challengeSubmissions: [],
    studyMaterials: [],
    completedLabIds: [],
    achievements: INITIAL_ACHIEVEMENTS,
    notifications: INITIAL_NOTIFICATIONS,
  };
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (parsed?.profile && Array.isArray(parsed.concepts)) {
        return {
          ...createInitialState(),
          ...parsed,
        };
      }
    }
  } catch {
    // ignore read failures
  }
  return createInitialState();
}

function updateConceptEntry(
  concepts: ConceptMastery[],
  concept: ConceptName,
  boost: number
): ConceptMastery[] {
  return concepts.map((item) => {
    if (item.concept !== concept) return item;
    const nextPercent = Math.min(100, Math.max(0, item.masteryPercent + boost));
    const status: ConceptMastery['status'] =
      nextPercent >= 80 ? 'mastered' : nextPercent > 0 ? 'needs_work' : 'not_explored';
    return {
      ...item,
      masteryPercent: nextPercent,
      status,
      attemptsCount: item.attemptsCount + 1,
    };
  });
}

export const LogicLensProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadState);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return localStorage.getItem('logiclens_signed_out') !== '1';
    } catch {
      return true;
    }
  });
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota failures
    }
  }, [state]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    (title: string, description?: string, variant: ToastMessage['variant'] = 'default') => {
      const id = generateId('toast');
      setToasts((prev) => [...prev.slice(-3), { id, title, description, variant }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3200);
    },
    []
  );

  const unlockAchievement = useCallback((prev: PersistedState, id: string): Achievement[] => {
    return prev.achievements.map((a) => (a.id === id ? { ...a, unlocked: true } : a));
  }, []);

  const signIn = useCallback(
    (email?: string, name?: string) => {
      setIsAuthenticated(true);
      try {
        localStorage.removeItem('logiclens_signed_out');
      } catch {
        // ignore
      }
      if (email || name) {
        setState((prev) => ({
          ...prev,
          profile: {
            ...prev.profile,
            email: email || prev.profile.email,
            name: name || prev.profile.name,
          },
        }));
      }
      notify('Welcome back', 'Ready for your next investigation.', 'success');
    },
    [notify]
  );

  const register = useCallback(
    (payload: Partial<UserProfile>) => {
      setIsAuthenticated(true);
      try {
        localStorage.removeItem('logiclens_signed_out');
      } catch {
        // ignore
      }
      setState((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          ...payload,
          id: generateId('user'),
          createdAt: new Date().toISOString(),
        },
      }));
      notify('Account created', 'Welcome to LogicLens!', 'success');
    },
    [notify]
  );

  const signOut = useCallback(() => {
    setIsAuthenticated(false);
    try {
      localStorage.setItem('logiclens_signed_out', '1');
    } catch {
      // ignore
    }
  }, []);

  const updateProfile = useCallback(
    (patch: Partial<UserProfile>) => {
      setState((prev) => ({
        ...prev,
        profile: { ...prev.profile, ...patch },
      }));
      notify('Profile saved', 'Your learning preferences were updated.', 'success');
    },
    [notify]
  );

  const runInvestigation = useCallback(
    (code: string, language: ProgrammingLanguage, title?: string): CodeInvestigation => {
      const result = analyzeCodeSnippet(code, language, title);
      setState((prev) => {
        const boost = result.issueDetected ? 18 : 25;
        let achievements = unlockAchievement(prev, 'first_inv');
        if (result.concept === 'Loops' || result.concept === 'Nested Loops') {
          achievements = achievements.map((a) =>
            a.id === 'loop_master' ? { ...a, unlocked: true } : a
          );
        }
        return {
          ...prev,
          investigations: [result, ...prev.investigations],
          concepts: updateConceptEntry(prev.concepts, result.concept, boost),
          achievements,
        };
      });
      notify(
        result.issueDetected ? 'Misconception detected' : 'Analysis complete',
        result.misconceptionTitle,
        result.issueDetected ? 'default' : 'success'
      );
      return result;
    },
    [notify, unlockAchievement]
  );

  const recordChapterExercise = useCallback(
    (chapterId: string, passed: boolean, concept: ConceptName) => {
      setState((prev) => {
        const current = prev.chapterProgress[chapterId] ?? {
          chapterId,
          exerciseAttempted: false,
          quizScore: null,
          completed: false,
        };
        return {
          ...prev,
          chapterProgress: {
            ...prev.chapterProgress,
            [chapterId]: { ...current, exerciseAttempted: true },
          },
          concepts: passed ? updateConceptEntry(prev.concepts, concept, 12) : prev.concepts,
        };
      });
    },
    []
  );

  const recordChapterQuiz = useCallback(
    (chapterId: string, scorePercent: number, concept: ConceptName) => {
      setState((prev) => {
        const current = prev.chapterProgress[chapterId] ?? {
          chapterId,
          exerciseAttempted: false,
          quizScore: null,
          completed: false,
        };
        return {
          ...prev,
          chapterProgress: {
            ...prev.chapterProgress,
            [chapterId]: { ...current, quizScore: scorePercent },
          },
          concepts: updateConceptEntry(
            prev.concepts,
            concept,
            scorePercent >= 60 ? 20 : 8
          ),
        };
      });
    },
    []
  );

  const markChapterComplete = useCallback(
    (chapterId: string, concept: ConceptName) => {
      setState((prev) => {
        const current = prev.chapterProgress[chapterId] ?? {
          chapterId,
          exerciseAttempted: true,
          quizScore: 100,
          completed: false,
        };
        const updatedProgress = {
          ...prev.chapterProgress,
          [chapterId]: { ...current, completed: true },
        };
        const completedCount = Object.values(updatedProgress).filter((c) => c.completed).length;
        const achievements =
          completedCount >= 3 ? unlockAchievement(prev, 'logic_explorer') : prev.achievements;
        return {
          ...prev,
          chapterProgress: updatedProgress,
          concepts: updateConceptEntry(prev.concepts, concept, 20),
          achievements,
        };
      });
      notify('Chapter completed', 'Great work keeping your momentum.', 'success');
    },
    [notify, unlockAchievement]
  );

  const submitChallenge = useCallback(
    (answers: Record<string, number>): ChallengeSubmission => {
      let score = 0;
      WEEKLY_CHALLENGE.questions.forEach((q) => {
        if (answers[q.id] === q.correctIndex) score += 1;
      });
      const totalQuestions = WEEKLY_CHALLENGE.questions.length;
      const percentage = Math.round((score / totalQuestions) * 100);
      const submission: ChallengeSubmission = {
        id: generateId('sub'),
        challengeId: WEEKLY_CHALLENGE.id,
        title: WEEKLY_CHALLENGE.title,
        score,
        totalQuestions,
        percentage,
        answers,
        submittedAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        challengeSubmissions: [submission, ...prev.challengeSubmissions],
        concepts: prev.concepts.map((c) => ({
          ...c,
          masteryPercent: Math.min(100, c.masteryPercent + Math.round(percentage * 0.15)),
          status:
            c.masteryPercent + Math.round(percentage * 0.15) >= 80
              ? 'mastered'
              : c.masteryPercent + Math.round(percentage * 0.15) > 0
                ? 'needs_work'
                : 'not_explored',
        })),
        achievements: unlockAchievement(prev, 'consistency_champ'),
        notifications: prev.notifications.map((n) => ({ ...n, read: true })),
      }));
      notify('Challenge submitted', `You scored ${score}/${totalQuestions} (${percentage}%).`, 'success');
      return submission;
    },
    [notify, unlockAchievement]
  );

  const addStudyMaterial = useCallback(
    (filename: string, sizeKB: number) => {
      const material: StudyMaterial = {
        id: generateId('mat'),
        filename,
        sizeKB,
        uploadedAt: new Date().toISOString(),
      };
      setState((prev) => ({ ...prev, studyMaterials: [material, ...prev.studyMaterials] }));
      notify('Study material added', filename, 'success');
    },
    [notify]
  );

  const completeLabExercise = useCallback(
    (labId: string, mode: 'predict' | 'find_mistake' | 'change_line') => {
      setState((prev) => {
        const nextIds = prev.completedLabIds.includes(labId)
          ? prev.completedLabIds
          : [...prev.completedLabIds, labId];
        let achievements = prev.achievements;
        if (mode === 'find_mistake') {
          achievements = achievements.map((a) =>
            a.id === 'debug_detective' ? { ...a, unlocked: true } : a
          );
        }
        if (nextIds.length >= 3) {
          achievements = achievements.map((a) =>
            a.id === 'misconception_breaker' ? { ...a, unlocked: true } : a
          );
        }
        return {
          ...prev,
          completedLabIds: nextIds,
          achievements,
        };
      });
    },
    []
  );

  const markNotificationRead = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, []);

  const resetDemoState = useCallback(() => {
    setState(createInitialState());
    notify('Workspace reset', 'All local progress has been cleared.');
  }, [notify]);

  const logicScore = Math.round(
    state.concepts.reduce((sum, c) => sum + c.masteryPercent, 0) / state.concepts.length
  );

  const practiceAnswerCount =
    state.completedLabIds.length +
    state.challengeSubmissions.reduce((s, sub) => s + Object.keys(sub.answers).length, 0);

  return (
    <LogicLensContext.Provider
      value={{
        ...state,
        isAuthenticated,
        toasts,
        logicScore,
        practiceAnswerCount,
        signIn,
        register,
        signOut,
        updateProfile,
        runInvestigation,
        recordChapterExercise,
        recordChapterQuiz,
        markChapterComplete,
        submitChallenge,
        addStudyMaterial,
        completeLabExercise,
        markNotificationRead,
        markAllNotificationsRead,
        notify,
        dismissToast,
        resetDemoState,
      }}
    >
      {children}
    </LogicLensContext.Provider>
  );
};

export function useLogicLens(): LogicLensContextValue {
  const ctx = useContext(LogicLensContext);
  if (!ctx) throw new Error('useLogicLens must be used inside LogicLensProvider');
  return ctx;
}
