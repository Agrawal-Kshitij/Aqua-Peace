import { cva } from 'class-variance-authority';
import React, { forwardRef } from 'react';
import { cn } from '../../lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-slate-900 text-white hover:bg-slate-800',
        secondary: 'border border-slate-200 bg-white text-slate-700 hover:border-brand-200 hover:text-brand-700',
        ghost: 'bg-transparent text-slate-700 hover:bg-brand-50 hover:text-brand-700',
      },
      size: {
        default: 'px-5 py-3',
        sm: 'px-4 py-2',
        lg: 'px-6 py-3.5',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

const Button = forwardRef(({ className, variant, size, asChild = false, children, ...props }, ref) => {
  const baseClassName = cn(buttonVariants({ variant, size, className }));

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      className: cn(baseClassName, children.props.className),
      ref,
      ...props,
    });
  }

  return (
    <button ref={ref} className={baseClassName} {...props}>
      {children}
    </button>
  );
});

Button.displayName = 'Button';

export { Button, buttonVariants };
