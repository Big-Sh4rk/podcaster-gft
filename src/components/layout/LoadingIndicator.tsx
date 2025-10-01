'use client';

import { useIsFetching } from '@tanstack/react-query';
import { cn } from '@/lib/utils';

export function LoadingIndicator() {
  const isFetching = useIsFetching();

  return (
    <div
      className={cn(
        'h-4 w-4 rounded-full bg-primary transition-opacity duration-300',
        isFetching > 0 ? 'animate-pulse opacity-100' : 'opacity-0'
      )}
      role="status"
      aria-live="polite"
      aria-label={isFetching ? 'Loading' : 'Finished loading'}
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
}
