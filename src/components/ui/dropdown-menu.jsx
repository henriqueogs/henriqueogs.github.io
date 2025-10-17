import * as DropdownPrimitive from '@radix-ui/react-dropdown-menu';
import { cn } from '../../lib/utils';

export const DropdownMenu = DropdownPrimitive.Root;
export const DropdownMenuTrigger = DropdownPrimitive.Trigger;
export const DropdownMenuContent = ({ className, ...props }) => (
  <DropdownPrimitive.Content
    className={cn(
      'z-50 min-w-[12rem] overflow-hidden rounded-md border border-border bg-card p-2 text-sm shadow-lg focus:outline-none',
      className
    )}
    align="end"
    sideOffset={8}
    {...props}
  />
);
export const DropdownMenuItem = ({ className, ...props }) => (
  <DropdownPrimitive.Item
    className={cn(
      'flex cursor-pointer select-none items-center rounded-md px-3 py-2 text-sm text-text outline-none focus:bg-primary-light focus:text-primary',
      className
    )}
    {...props}
  />
);
export const DropdownMenuLabel = ({ className, ...props }) => (
  <DropdownPrimitive.Label className={cn('px-3 py-1.5 text-xs font-semibold uppercase text-text-muted', className)} {...props} />
);
export const DropdownMenuSeparator = ({ className, ...props }) => (
  <DropdownPrimitive.Separator className={cn('my-2 h-px bg-border', className)} {...props} />
);
