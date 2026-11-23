import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

type Variant = 'primary' | 'gold' | 'outline' | 'ghost' | 'white';

interface ButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  size?: 'sm' | 'md' | 'lg';
  type?: 'button' | 'submit';
  className?: string;
  icon?: ReactNode;
}

const base =
  'inline-flex items-center justify-center gap-2 font-heading font-semibold rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-offset-2';

const variants: Record<Variant, string> = {
  primary: 'bg-navy-800 text-white hover:bg-navy-900 shadow-premium hover:shadow-premium-lg',
  gold: 'bg-gold-500 text-navy-900 hover:bg-gold-400 shadow-gold hover:shadow-premium-lg',
  outline: 'border-2 border-navy-800 text-navy-800 hover:bg-navy-800 hover:text-white',
  ghost: 'text-navy-800 hover:bg-navy-50',
  white: 'bg-white text-navy-800 hover:bg-gold-50 shadow-premium',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
};

export default function Button({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  icon,
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  const content = (
    <>
      {children}
      {icon && <span className="transition-transform duration-300 group-hover:translate-x-1">{icon}</span>}
    </>
  );

  const motionProps = {
    whileHover: { y: -2 },
    whileTap: { scale: 0.98 },
  };

  if (to) {
    return (
      <Link to={to} className={`group ${classes}`}>
        <motion.span className="inline-flex items-center gap-2" {...motionProps}>
          {content}
        </motion.span>
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={`group ${classes}`}>
        <motion.span className="inline-flex items-center gap-2" {...motionProps}>
          {content}
        </motion.span>
      </a>
    );
  }

  return (
    <motion.button type={type} onClick={onClick} className={`group ${classes}`} {...motionProps}>
      {content}
    </motion.button>
  );
}
