import { cn } from '../../lib/utils';

export function Progress({ value = 0, className }) {
  return (
    <div className={cn('relative h-3 w-full overflow-hidden rounded-full bg-primary-light', className)}>
      <div
        className="h-full rounded-full bg-primary transition-all"
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}
