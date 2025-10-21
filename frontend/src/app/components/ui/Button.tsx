import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', ...props }) => {
  return (
    <button
      className={`w-full py-2 px-4 rounded-md text-white font-medium ${
        variant === 'primary'
          ? 'bg-[var(--primary)] hover:bg-blue-700'
          : 'bg-[var(--secondary)] hover:bg-red-700'
      }`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;