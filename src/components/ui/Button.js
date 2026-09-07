import { memo } from 'react';
import { motion } from 'framer-motion';

const variants = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  ghost: 'inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-primary dark:text-secondary hover:bg-primary/10 transition-all duration-300',
};

function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  type = 'button',
  className = '',
  ariaLabel,
  ...props
}) {
  const classes = `${variants[variant] || variants.primary} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className={classes}
        aria-label={ariaLabel}
        {...props}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={classes}
      aria-label={ariaLabel}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export default memo(Button);
