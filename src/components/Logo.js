import React from 'react';
import { cn } from '@/lib/utils';
import logoDefault from '../assets/images/logo.svg';
import logoWhite from '../assets/images/logo-white.svg';

const Logo = ({ className, variant = 'default', ...props }) => {
  const logoSrc = variant === 'white' ? logoWhite : logoDefault;

  return (
    <img
      src={logoSrc}
      alt="Chequeado Logo"
      className={cn('h-6 w-auto', className)}
      {...props}
    />
  );
};

export default Logo; 