// frontend/src/App.tsx
import React, { useState } from 'react';
import { useHabits } from './hooks/useHabits';
import { useAuth } from './hooks/useAuth';
import { HabitList } from './components/habits/HabitList';
import { Button } from './components/ui/Button';
import { Card } from './components/ui/Card';

/**
 * Main application layout assembling authentication state wrappers,
 * habit creation controls, and historical validation metrics[cite: 18].
 */
export default function App() {
  const { user, isAuthenticated, login, logout, isLoading: authLoading } = useAuth();
  const { habits, isLoading: habitsLoading, error, togglingId, addHabit, toggleHabitStatus } = useHabits();

  // Local state for the new habit entry form
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form local state for simple authentication presentation
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);

  const handleCreateHabit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsSubmitting(true);
    try {
      await addHabit(title, description);
      setTitle('');
      setDescription('');
    } catch (err) {
      // Error state handled globally via useHabits hook
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    try {
      await login(email, password);
    } catch (err: any) {
      setAuthError(err.message || 'Authentication failed.');
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-pulse text-sm font-medium text-gray-500">Loading session context...</div>
      </div>
    );
  }

  // Render a minimal, secure authentication shell if local session is absent
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <Card className="w-full max-w-md p-8 shadow-md">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold tracking-tight text-gray-900">Habit Tracker Login</h1>
            <p className="text-sm text-gray-500 mt-1">Access your routine database and streaks</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="user@example.com"
                required
                className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none text-sm focus:border-gray-400 transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none text-sm focus:border-gray-400 transition-colors"
              />
            </div>

            {authError && (
              <p className="text-xs font-medium text-red-500 bg-red-50 p-2.5 rounded-lg border border-red-100">{authError}</p>
            )}

            <Button type="submit" className="w-full py-2.5 bg-gray-900 text-white rounded-lg font-medium text-sm hover:bg-gray-800">
              Sign In
            </Button>
          </form>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/50 pb-12 text-gray-800">
      {/* Navigation Top Bar */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10 shadow-sm/5">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
              Routine.io
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-500 font-medium hidden sm:inline">{user?.name}</span>
            <Button onClick={logout} className="text-xs px-3 py-1.5 border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50">
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 pt-8 space-y-6">
        {/* Error notification banner */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-sm font-medium text-red-600 shadow-sm">
            ⚠️ {error}
          </div>
        )}

        {/* Create Habit Block Card */}
        <Card className="p-6">
          <h2 className="text-base font-bold text-gray-900 mb-4 tracking-tight">Define Target Habit Routine</h2>
          <form onSubmit={handleCreateHabit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="What action sequence will you track? (e.g. Read Books)"
                maxLength={80}
                required
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:border-gray-400 transition-colors"
              />
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Description / contextual cues (Optional)"
                maxLength={200}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:border-gray-400 transition-colors"
              />
            </div>
            <div className="flex justify-end">
              <Button
                type="submit"
                disabled={isSubmitting || !title.trim()}
                className="px-5 py-2 text-sm font-medium bg-gray-900 text-white rounded-lg hover:bg-gray-800 disabled:opacity-50"
              >
                {isSubmitting ? 'Creating...' : '+ Add Tracker'}
              </Button>
            </div>
          </form>
        </Card>

        {/* Header Summary Metadata */}
        <div className="flex items-center justify-between pt-2">
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-400">Your Active Tracking Metrics</h2>
          <span className="text-xs font-semibold px-2 py-0.5 bg-gray-100 text-gray-500 rounded-md">
            {habits.length} configured
          </span>
        </div>

        {/* Dashboard Routine Output Array */}
        {habitsLoading ? (
          <div className="space-y-3">
            {[...Array(2)].map((_, idx) => (
              <div key={idx} className="h-20 w-full bg-gray-100 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : (
          <HabitList habits={habits} onToggleHabit={toggleHabitStatus} togglingId={togglingId} />
        )}
      </main>
    </div>
  );
}