import { cn } from '../../lib/utils';

export function Badge({ className, variant = 'default', ...props }) {
  const variants = {
    default: 'bg-primary-light text-primary border border-transparent',
    outline: 'border border-border text-text',
    success: 'bg-green-100 text-green-700 border border-transparent',
  };

  return (
    <span
      className={cn('inline-flex items-center rounded-full px-3 py-1 text-xs font-medium', variants[variant], className)}
      {...props}
    />
  );
}
