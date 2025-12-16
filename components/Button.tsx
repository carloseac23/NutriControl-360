import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'outline';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  isLoading = false, 
  className = '', 
  ...props 
}) => {
  const baseStyle = "px-4 py-3 rounded-xl font-semibold transition-all duration-200 active:scale-95 flex items-center justify-center gap-2";
  
  const variants = {
    // Primary uses the Main Indigo (#1B008B)
    primary: "bg-[#1B008B] text-white hover:bg-[#0F004F] shadow-lg shadow-[#1B008B]/30",
    // Secondary uses the Coral (#ED1650)
    secondary: "bg-[#ED1650] text-white hover:bg-[#B20F3B] shadow-lg shadow-[#ED1650]/30",
    danger: "bg-[#B20F3B] text-white hover:bg-red-800",
    outline: "border-2 border-slate-200 text-[#0F004F] hover:bg-slate-50"
  };

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${isLoading ? 'opacity-70 cursor-not-allowed' : ''} ${className}`}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      ) : children}
    </button>
  );
};