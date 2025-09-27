import React from 'react';
import PropTypes from 'prop-types';
import LoadingSpinner from './LoadingSpinner';

/**
 * Reusable Button Component
 * Provides consistent styling and behavior across the application
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Button content
 * @param {string} props.variant - Button style variant
 * @param {string} props.size - Button size
 * @param {boolean} props.loading - Loading state
 * @param {boolean} props.disabled - Disabled state
 * @param {string} props.className - Additional CSS classes
 * @param {Function} props.onClick - Click handler
 * @param {string} props.type - Button type (button, submit, reset)
 * @param {Object} props.icon - Icon component to display
 * @param {string} props.iconPosition - Icon position (left, right)
 * @returns {JSX.Element} Button component
 */
const Button = ({
  children,
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  className = '',
  onClick,
  type = 'button',
  icon: Icon,
  iconPosition = 'left',
  ...props
}) => {
  // Base button classes
  const baseClasses = `
    inline-flex items-center justify-center
    font-semibold rounded-full
    transition-all duration-300
    focus:outline-none focus:ring-2 focus:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed
    transform active:scale-95
  `;

  // Variant classes
  const variantClasses = {
    primary: `
      bg-gradient-to-r from-twister-red via-twister-blue to-twister-yellow
      text-white shadow-lg hover:shadow-xl
      hover:scale-105 focus:ring-twister-blue
    `,
    secondary: `
      bg-white/80 backdrop-blur-sm text-gray-800
      border border-gray-200 shadow-md
      hover:bg-white hover:shadow-lg
      hover:scale-105 focus:ring-gray-300
    `,
    outline: `
      bg-transparent border-2 border-current
      hover:bg-current hover:text-white
      focus:ring-current
    `,
    ghost: `
      bg-transparent text-gray-600
      hover:bg-gray-100 hover:text-gray-800
      focus:ring-gray-300
    `,
    danger: `
      bg-gradient-to-r from-red-500 to-red-600
      text-white shadow-lg hover:shadow-xl
      hover:from-red-600 hover:to-red-700
      hover:scale-105 focus:ring-red-500
    `,
    success: `
      bg-gradient-to-r from-green-500 to-green-600
      text-white shadow-lg hover:shadow-xl
      hover:from-green-600 hover:to-green-700
      hover:scale-105 focus:ring-green-500
    `
  };

  // Size classes
  const sizeClasses = {
    small: 'px-3 py-2 text-sm',
    medium: 'px-6 py-3 text-base',
    large: 'px-8 py-4 text-lg'
  };

  // Combine all classes
  const buttonClasses = `
    ${baseClasses}
    ${variantClasses[variant] || variantClasses.primary}
    ${sizeClasses[size] || sizeClasses.medium}
    ${className}
  `;

  // Handle click with loading state
  const handleClick = (e) => {
    if (loading || disabled) {
      e.preventDefault();
      return;
    }
    if (onClick) {
      onClick(e);
    }
  };

  return (
    <button
      type={type}
      className={buttonClasses}
      onClick={handleClick}
      disabled={disabled || loading}
      {...props}
    >
      {/* Loading spinner */}
      {loading && (
        <LoadingSpinner 
          size="small" 
          className={`${iconPosition === 'right' ? 'ml-2' : 'mr-2'}`}
        />
      )}

      {/* Left icon */}
      {Icon && iconPosition === 'left' && !loading && (
        <Icon className={`w-4 h-4 ${children ? 'mr-2' : ''}`} />
      )}

      {/* Button content */}
      {children && (
        <span className={loading ? 'opacity-70' : ''}>
          {children}
        </span>
      )}

      {/* Right icon */}
      {Icon && iconPosition === 'right' && !loading && (
        <Icon className={`w-4 h-4 ${children ? 'ml-2' : ''}`} />
      )}
    </button>
  );
};

Button.propTypes = {
  children: PropTypes.node,
  variant: PropTypes.oneOf(['primary', 'secondary', 'outline', 'ghost', 'danger', 'success']),
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  loading: PropTypes.bool,
  disabled: PropTypes.bool,
  className: PropTypes.string,
  onClick: PropTypes.func,
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  icon: PropTypes.elementType,
  iconPosition: PropTypes.oneOf(['left', 'right'])
};

export default Button;