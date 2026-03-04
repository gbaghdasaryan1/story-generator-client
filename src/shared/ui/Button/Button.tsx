import { ButtonHTMLAttributes, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { buttonVariants } from '@/shared/lib/animations';
import styles from './Button.module.scss';

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart' | 'onAnimationEnd'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'small' | 'medium' | 'large' | 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  isLoading?: boolean;
  loadingText?: string;
  children: ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size: propSize = 'medium',
  fullWidth = false,
  isLoading = false,
  loadingText,
  disabled,
  className,
  children,
  ...props
}) => {
  // Normalize size prop (support both sm/md/lg and small/medium/large)
  const size = propSize === 'sm' ? 'small' : propSize === 'md' ? 'medium' : propSize === 'lg' ? 'large' : propSize;
  
  return (
    <motion.button
      className={`
        ${styles.button}
        ${styles[variant]}
        ${styles[size]}
        ${fullWidth ? styles.fullWidth : ''}
        ${className || ''}
      `}
      disabled={disabled || isLoading}
      variants={buttonVariants}
      initial="rest"
      whileHover={!disabled && !isLoading ? "hover" : "rest"}
      whileTap={!disabled && !isLoading ? "tap" : "rest"}
      {...props}
    >
      {isLoading && <span className={styles.spinner} />}
      <span className={isLoading ? styles.loadingText : ''}>
        {isLoading && loadingText ? loadingText : children}
      </span>
    </motion.button>
  );
};
