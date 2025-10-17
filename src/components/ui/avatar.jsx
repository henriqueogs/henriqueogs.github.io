import { forwardRef } from 'react';
import { cn } from '../../lib/utils';

export const Avatar = forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('relative flex h-12 w-12 shrink-0 overflow-hidden rounded-full border border-border bg-primary-light text-primary', className)}
    {...props}
  />
));
Avatar.displayName = 'Avatar';

export const AvatarImage = ({ className, ...props }) => (
  <img className={cn('aspect-square h-full w-full object-cover', className)} {...props} />
);

export const AvatarFallback = ({ children, className, ...props }) => (
  <span className={cn('flex h-full w-full items-center justify-center text-sm font-semibold', className)} {...props}>
    {children}
  </span>
);
