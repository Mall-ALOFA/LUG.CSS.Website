'use client';

import { cn } from '@/lib/utils';
import { forwardRef, SVGAttributes } from 'react';

export interface LogoProps extends SVGAttributes<SVGSVGElement> {
  variant?: 'default' | 'horizontal' | 'icon-only';
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const sizeClasses = {
  sm: 'h-6 w-6',
  md: 'h-8 w-8',
  lg: 'h-10 w-10',
  xl: 'h-12 w-12',
};

const variantClasses = {
  default: '',
  horizontal: 'w-auto',
  'icon-only': '',
};

export const Logo = forwardRef<SVGSVGElement, LogoProps>(
  ({ className, variant = 'default', size = 'md', children, ...props }, ref) => {
    return (
      <svg
        ref={ref}
        className={cn(sizeClasses[size], variantClasses[variant], className)}
        viewBox="0 0 1080 897"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Computer Science Society Lancaster University Ghana"
        {...props}
      >
        {/* 
          Placeholder logo - replace with your actual vectorized logo SVG paths
          The viewBox matches your 1080x897 JPEG dimensions
        */}
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E40AF" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>
        
        {/* Background circle */}
        <circle cx="540" cy="448.5" r="400" fill="url(#logoGradient)" opacity="0.1" />
        
        {/* Main logo shape - replace with your actual logo paths */}
        <g transform="translate(180, 150)">
          {/* CSS text representation */}
          <text x="360" y="300" fontFamily="system-ui, sans-serif" fontSize="180" fontWeight="bold" fill="#1E40AF" textAnchor="middle">CSS</text>
          <text x="360" y="380" fontFamily="system-ui, sans-serif" fontSize="60" fill="#1E40AF" textAnchor="middle" opacity="0.8">Computer Science Society</text>
          <text x="360" y="450" fontFamily="system-ui, sans-serif" fontSize="40" fill="#3B82F6" textAnchor="middle" opacity="0.7">Lancaster University Ghana</text>
        </g>
        
        {/* Decorative code brackets */}
        <g fill="none" stroke="#1E40AF" strokeWidth="8" strokeLinecap="round" opacity="0.6">
          <path d="M100 200 L180 200 L180 300" />
          <path d="M980 200 L900 200 L900 300" transform="scale(-1, 1)" />
          <path d="M100 600 L180 600 L180 500" />
          <path d="M980 600 L900 600 L900 500" transform="scale(-1, 1)" />
        </g>
        
        {children}
      </svg>
    );
  }
);

Logo.displayName = 'Logo';

// Logo with text for horizontal layout
export function LogoWithText({ size = 'md', className }: Omit<LogoProps, 'variant'>) {
  return (
    <div className="flex items-center gap-2">
      <Logo variant="icon-only" size={size} className={className} />
      <span className="font-bold text-primary-600 dark:text-primary-400 hidden sm:block">
        CSS
      </span>
    </div>
  );
}