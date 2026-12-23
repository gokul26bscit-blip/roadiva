import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  LearningState,
  QuizAttempt,
  RecentItem,
  UserAccount,
} from '../types';
import { generateSalt, hashPassword } from '../utils/crypto';

const USERS_KEY = 'roadiva_users_v1';
const SESSION_KEY = 'roadiva_session_v1';
const LEARNING_PREFIX = 'roadiva_learning_v1_';

interface AppContextValue {
  user: UserAccount | null;
  learning: LearningState;
  lastQuizAttempt: QuizAttempt | null;
  setLastQuizAttempt: (attempt: QuizAttempt | null) => void;
  register: (name: string, email: string, password: string, state?: string, vehicleType?: string) => Promise<{ ok: boolean; error?: string }>;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  resetPassword: (email: string, newPassword: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (patch: Partial<Pick<UserAccount, 'name' | 'state' | 'vehicleType' | 'bio'>>) => void;
  changePassword: (currentPassword: string, newPassword: string) => Promise<{ ok: boolean; error?: string }>;
  toggleModuleComplete: (moduleId: string) => void;
  toggleSavedRule: (ruleId: string) => void;
  trackRecent: (item: Omit<RecentItem, 'viewedAt'>) => void;
  recordQuizAttempt: (attempt: QuizAttempt) => void;
  resetProgress: () => void;
  clearQuizHistory: () => void;
  exportData: () => string;
}

const DEFAULT_LEARNING: LearningState = {
  completedModules: [],
  savedRuleIds: ['prov-rule-139', 'prov-sec-134a'],
  recentItems: [],
  quizHistory: [],
};

const AppContext = createContext<AppContextValue | null>(null);

function loadUsers(): UserAccount[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveUsers(users: UserAccount[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function loadLearning(keySuffix: string): LearningState {
  try {
    const raw = localStorage.getItem(LEARNING_PREFIX + keySuffix);
    if (!raw) return DEFAULT_LEARNING;
    const parsed = JSON.parse(raw);
    return {
      completedModules: parsed.completedModules || [],
      savedRuleIds: parsed.savedRuleIds || [],
      recentItems: parsed.recentItems || [],
      quizHistory: parsed.quizHistory || [],
    };
  } catch {
    return DEFAULT_LEARNING;
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserAccount | null>(null);
  const [learning, setLearning] = useState<LearningState>(() => loadLearning('guest'));
  const [lastQuizAttempt, setLastQuizAttempt] = useState<QuizAttempt | null>(null);

  // Restore demo account & active session on mount
  useEffect(() => {
    const init = async () => {
      const users = loadUsers();
      if (!users.some((u) => u.email === 'demo@roadiva.in')) {
        const salt = 'roadiva_demo_2026';
        const passwordHash = await hashPassword('Roadiva@123', salt);
        users.push({
          id: 'demo-user-1',
          name: 'Aarav Sharma',
          email: 'demo@roadiva.in',
          passwordHash,
          salt,
          state: 'Maharashtra',
          vehicleType: 'Car & Two-Wheeler',
          bio: 'Final-year student learning Indian traffic laws and road safety.',
          joinedAt: '2026-08-15T10:00:00.000Z',
        });
        saveUsers(users);
      }

      const sessionEmail = localStorage.getItem(SESSION_KEY);
      if (sessionEmail) {
        const found = users.find((u) => u.email === sessionEmail);
        if (found) {
          setUser(found);
          setLearning(loadLearning(found.id));
          return;
        }
      }
      setLearning(loadLearning('guest'));
    };
    init();
  }, []);

  const persistLearning = (next: LearningState, targetUser: UserAccount | null = user) => {
    setLearning(next);
    localStorage.setItem(LEARNING_PREFIX + (targetUser ? targetUser.id : 'guest'), JSON.stringify(next));
  };

  const register = async (
    name: string,
    email: string,
    password: string,
    state = 'Delhi',
    vehicleType = 'Two-Wheeler'
  ) => {
    const cleanEmail = email.trim().toLowerCase();
    const users = loadUsers();
    if (users.some((u) => u.email === cleanEmail)) {
      return { ok: false, error: 'An account with this email already exists.' };
    }
    const salt = generateSalt();
    const passwordHash = await hashPassword(password, salt);
    const newUser: UserAccount = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: cleanEmail,
      passwordHash,
      salt,
      state,
      vehicleType,
      bio: 'Roadiva learner exploring Indian traffic rules.',
      joinedAt: new Date().toISOString(),
    };
    users.push(newUser);
    saveUsers(users);
    localStorage.setItem(SESSION_KEY, cleanEmail);
    setUser(newUser);
    setLearning(loadLearning(newUser.id));
    return { ok: true };
  };

  const login = async (email: string, password: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const users = loadUsers();
    const found = users.find((u) => u.email === cleanEmail);
    if (!found) {
      return { ok: false, error: 'No account found with this email address.' };
    }
    const checkHash = await hashPassword(password, found.salt);
    if (checkHash !== found.passwordHash) {
      return { ok: false, error: 'Incorrect password. Please try again.' };
    }
    localStorage.setItem(SESSION_KEY, cleanEmail);
    setUser(found);
    setLearning(loadLearning(found.id));
    return { ok: true };
  };

  const resetPassword = async (email: string, newPassword: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const users = loadUsers();
    const idx = users.findIndex((u) => u.email === cleanEmail);
    if (idx === -1) {
      return { ok: false, error: 'No registered account matches that email.' };
    }
    const salt = generateSalt();
    const passwordHash = await hashPassword(newPassword, salt);
    users[idx] = { ...users[idx], salt, passwordHash };
    saveUsers(users);
    return { ok: true };
  };

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
    setLearning(loadLearning('guest'));
  };

  const updateProfile = (patch: Partial<Pick<UserAccount, 'name' | 'state' | 'vehicleType' | 'bio'>>) => {
    if (!user) return;
    const users = loadUsers();
    const updated = { ...user, ...patch };
    const idx = users.findIndex((u) => u.id === user.id);
    if (idx !== -1) {
      users[idx] = updated;
      saveUsers(users);
    }
    setUser(updated);
  };

  const changePassword = async (currentPassword: string, newPassword: string) => {
    if (!user) return { ok: false, error: 'Please sign in first.' };
    const check = await hashPassword(currentPassword, user.salt);
    if (check !== user.passwordHash) {
      return { ok: false, error: 'Current password is incorrect.' };
    }
    const salt = generateSalt();
    const passwordHash = await hashPassword(newPassword, salt);
    const updated = { ...user, salt, passwordHash };
    const users = loadUsers();
    const idx = users.findIndex((u) => u.id === user.id);
    if (idx !== -1) {
      users[idx] = updated;
      saveUsers(users);
    }
    setUser(updated);
    return { ok: true };
  };

  const toggleModuleComplete = (moduleId: string) => {
    const exists = learning.completedModules.includes(moduleId);
    const completedModules = exists
      ? learning.completedModules.filter((id) => id !== moduleId)
      : [...learning.completedModules, moduleId];
    persistLearning({ ...learning, completedModules });
  };

  const toggleSavedRule = (ruleId: string) => {
    const exists = learning.savedRuleIds.includes(ruleId);
    const savedRuleIds = exists
      ? learning.savedRuleIds.filter((id) => id !== ruleId)
      : [...learning.savedRuleIds, ruleId];
    persistLearning({ ...learning, savedRuleIds });
  };

  const trackRecent = (item: Omit<RecentItem, 'viewedAt'>) => {
    const filtered = learning.recentItems.filter((r) => r.id !== item.id);
    const nextRecent: RecentItem[] = [
      { ...item, viewedAt: new Date().toISOString() },
      ...filtered,
    ].slice(0, 8);
    persistLearning({ ...learning, recentItems: nextRecent });
  };

  const recordQuizAttempt = (attempt: QuizAttempt) => {
    setLastQuizAttempt(attempt);
    const quizHistory = [attempt, ...learning.quizHistory].slice(0, 30);
    persistLearning({ ...learning, quizHistory });
  };

  const resetProgress = () => {
    persistLearning({ ...learning, completedModules: [], recentItems: [] });
  };

  const clearQuizHistory = () => {
    persistLearning({ ...learning, quizHistory: [] });
  };

  const exportData = () => {
    return JSON.stringify(
      {
        app: 'Roadiva',
        exportedAt: new Date().toISOString(),
        user: user ? { name: user.name, email: user.email, state: user.state, vehicleType: user.vehicleType } : 'Guest',
        learning,
      },
      null,
      2
    );
  };

  return (
    <AppContext.Provider
      value={{
        user,
        learning,
        lastQuizAttempt,
        setLastQuizAttempt,
        register,
        login,
        resetPassword,
        logout,
        updateProfile,
        changePassword,
        toggleModuleComplete,
        toggleSavedRule,
        trackRecent,
        recordQuizAttempt,
        resetProgress,
        clearQuizHistory,
        exportData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

