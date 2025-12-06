import React from 'react';
import { Link } from 'react-router-dom';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'white' | 'outline-white';
  to?: string;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  fullWidth?: boolean;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  to, 
  onClick, 
  className = '',
  type = 'button',
  fullWidth = false,
  disabled = false,
}) => {
  const baseStyles = "inline-flex items-center justify-center px-8 py-3.5 text-sm font-bold uppercase tracking-wider rounded transition-all duration-300 transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:active:scale-100";
  
  const variants = {
    primary: "bg-primary text-white hover:bg-primary-dark shadow-lg shadow-primary/25 focus:ring-primary",
    secondary: "bg-secondary text-white hover:bg-secondary-light shadow-lg shadow-secondary/25 focus:ring-secondary",
    outline: "border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary",
    white: "bg-white text-primary hover:bg-gray-50 shadow-lg shadow-black/10 focus:ring-white",
    'outline-white': "border-2 border-white text-white hover:bg-white hover:text-primary focus:ring-white shadow-lg shadow-black/10"
  };

  const widthClass = fullWidth ? "w-full" : "";
  const finalClass = `${baseStyles} ${variants[variant]} ${widthClass} ${className}`;

  if (to) {
    return (
      <Link to={to} className={finalClass}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={finalClass} disabled={disabled}>
      {children}
    </button>
  );
};

export default Button;