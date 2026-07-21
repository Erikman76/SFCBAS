import React from 'react';
import logoImg from '../assets/images/regenerated_image_1784676356485.png';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  showSubtitle = true,
}) => {
  const sizeClasses = {
    sm: 'h-12 w-auto',
    md: 'h-20 w-auto',
    lg: 'h-32 w-auto',
    xl: 'h-44 w-auto',
  }[size];

  return (
    <div className={`inline-flex flex-col items-center justify-center ${className}`}>
      <div className="bg-white p-1.5 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-center justify-center overflow-hidden">
        <img
          src={logoImg}
          alt="San Francisco CBAS Adult Day Health Center Logo"
          className={`${sizeClasses} object-contain rounded-lg`}
          referrerPolicy="no-referrer"
        />
      </div>
      {showSubtitle && (
        <span className="sr-only">
          San Francisco CBAS Adult Day Health Center
        </span>
      )}
    </div>
  );
};

