import React from 'react';
import PropTypes from 'prop-types';

/**
 * Reusable Card Component
 * Provides consistent card styling with glass morphism effect
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Card content
 * @param {string} props.className - Additional CSS classes
 * @param {string} props.variant - Card style variant
 * @param {boolean} props.hover - Enable hover effects
 * @param {Function} props.onClick - Click handler (makes card clickable)
 * @param {string} props.padding - Padding size
 * @returns {JSX.Element} Card component
 */
const Card = ({
  children,
  className = '',
  variant = 'default',
  hover = false,
  onClick,
  padding = 'medium',
  ...props
}) => {
  // Base card classes
  const baseClasses = `
    bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl 
    border border-white/30 transition-all duration-300
  `;

  // Variant classes
  const variantClasses = {
    default: '',
    elevated: 'shadow-2xl',
    flat: 'shadow-md',
    outlined: 'border-2 border-gray-200 shadow-sm',
    gradient: 'bg-gradient-to-br from-white/90 to-white/70'
  };

  // Padding classes
  const paddingClasses = {
    none: '',
    small: 'p-4',
    medium: 'p-6',
    large: 'p-8'
  };

  // Hover classes
  const hoverClasses = hover || onClick
    ? 'hover:shadow-2xl hover:scale-105 hover:-translate-y-1'
    : '';

  // Clickable classes
  const clickableClasses = onClick
    ? 'cursor-pointer active:scale-95'
    : '';

  // Combine all classes
  const cardClasses = `
    ${baseClasses}
    ${variantClasses[variant] || variantClasses.default}
    ${paddingClasses[padding] || paddingClasses.medium}
    ${hoverClasses}
    ${clickableClasses}
    ${className}
  `;

  // Handle click events
  const handleClick = (e) => {
    if (onClick) {
      onClick(e);
    }
  };

  // Handle keyboard events for accessibility
  const handleKeyDown = (e) => {
    if (onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick(e);
    }
  };

  return (
    <div
      className={cardClasses}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      {...props}
    >
      {children}
    </div>
  );
};

Card.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  variant: PropTypes.oneOf(['default', 'elevated', 'flat', 'outlined', 'gradient']),
  hover: PropTypes.bool,
  onClick: PropTypes.func,
  padding: PropTypes.oneOf(['none', 'small', 'medium', 'large'])
};

/**
 * Card Header Component
 * Provides consistent header styling within cards
 */
export const CardHeader = ({ children, className = '', ...props }) => (
  <div className={`mb-4 ${className}`} {...props}>
    {children}
  </div>
);

CardHeader.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string
};

/**
 * Card Title Component
 * Provides consistent title styling within cards
 */
export const CardTitle = ({ children, className = '', as: Component = 'h3', ...props }) => (
  <Component className={`text-xl font-bold text-gray-800 ${className}`} {...props}>
    {children}
  </Component>
);

CardTitle.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  as: PropTypes.elementType
};

/**
 * Card Content Component
 * Provides consistent content styling within cards
 */
export const CardContent = ({ children, className = '', ...props }) => (
  <div className={`text-gray-600 ${className}`} {...props}>
    {children}
  </div>
);

CardContent.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string
};

/**
 * Card Footer Component
 * Provides consistent footer styling within cards
 */
export const CardFooter = ({ children, className = '', ...props }) => (
  <div className={`mt-4 pt-4 border-t border-gray-200 ${className}`} {...props}>
    {children}
  </div>
);

CardFooter.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string
};

export default Card;