import { useEffect } from 'react';

export const ProfilerPage = () => {
  useEffect(() => {
    // Navigate to the standalone profiler service
    // The profiler runs independently and maintains all its functionality
    window.location.href = 'http://localhost:3001';
  }, []);

  return (
    <div data-testid="profiler-page" className="fixed inset-0 bg-[hsl(var(--bg))] flex items-center justify-center">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-[hsl(var(--primary))] border-t-transparent mb-4"></div>
        <p className="font-display text-base text-[hsl(var(--fg))] mb-2">
          Loading GPU Profiler...
        </p>
        <p className="font-display text-xs text-[hsl(var(--fg-muted))]">
          You'll be redirected to the profiler interface
        </p>
      </div>
    </div>
  );
};
