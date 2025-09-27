import React from 'react';
import PropTypes from 'prop-types';

/**
 * Loading Spinner Component
 * Displays an animated loading indicator with optional message
 * @param {Object} props - Component props
 * @param {string} props.size - Spinner size (small, medium, large)
 * @param {string} props.message - Optional loading message
 * @param {string} props.className - Additional CSS classes
 * @returns {JSX.Element} Loading spinner component
 */
const LoadingSpinner = ({ 
  size = 'medium', 
  message = '', 
  className = '' 
}) => {
  const sizeClasses = {
    small: 'w-4 h-4',
    medium: 'w-8 h-8',
    large: 'w-12 h-12'
  };

  const containerClasses = {
    small: 'gap-2',
    medium: 'gap-3',
    large: 'gap-4'
  };

  return (
    <div className={`flex flex-col items-center justify-center ${containerClasses[size]} ${className}`}>
      {/* Spinner */}
      <div className="relative">
        {/* Outer ring */}
        <div 
          className={`${sizeClasses[size]} border-4 border-gray-200 rounded-full animate-spin`}
          style={{
            borderTopColor: '#FF6B6B',
            borderRightColor: '#4ECDC4',
            borderBottomColor: '#FFE66D',
            borderLeftColor: '#95E1D3'
          }}
        />
        
        {/* Inner ring for extra visual appeal */}
        <div 
          className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 ${
            size === 'large' ? 'w-6 h-6' : size === 'medium' ? 'w-4 h-4' : 'w-2 h-2'
          } border-2 border-transparent rounded-full animate-spin`}
          style={{
            borderTopColor: '#A8E6CF',
            borderBottomColor: '#FFB74D',
            animationDirection: 'reverse',
            animationDuration: '0.8s'
          }}
        />
      </div>

      {/* Loading message */}
      {message && (
        <p className={`text-gray-600 text-center ${
          size === 'large' ? 'text-lg' : size === 'medium' ? 'text-base' : 'text-sm'
        }`}>
          {message}
          <span className="loading-dots"></span>
        </p>
      )}
    </div>
  );
};

LoadingSpinner.propTypes = {
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  message: PropTypes.string,
  className: PropTypes.string
};

export default LoadingSpinner;