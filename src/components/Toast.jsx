import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';

/**
 * Toast Notification Component
 * Displays temporary notification messages with different types
 * @param {Object} props - Component props
 * @param {string} props.id - Unique toast identifier
 * @param {string} props.message - Toast message content
 * @param {string} props.type - Toast type (success, error, warning, info)
 * @param {Function} props.onClose - Close handler function
 * @param {number} props.duration - Auto-dismiss duration in milliseconds
 * @returns {JSX.Element} Toast notification component
 */
const Toast = ({ 
  id, 
  message, 
  type = 'info', 
  onClose, 
  duration = 5000 
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);

  // Toast type configurations
  const toastConfig = {
    success: {
      icon: CheckCircle,
      bgColor: 'bg-green-50 border-green-200',
      iconColor: 'text-green-500',
      textColor: 'text-green-800',
      progressColor: 'bg-green-500'
    },
    error: {
      icon: XCircle,
      bgColor: 'bg-red-50 border-red-200',
      iconColor: 'text-red-500',
      textColor: 'text-red-800',
      progressColor: 'bg-red-500'
    },
    warning: {
      icon: AlertTriangle,
      bgColor: 'bg-yellow-50 border-yellow-200',
      iconColor: 'text-yellow-500',
      textColor: 'text-yellow-800',
      progressColor: 'bg-yellow-500'
    },
    info: {
      icon: Info,
      bgColor: 'bg-blue-50 border-blue-200',
      iconColor: 'text-blue-500',
      textColor: 'text-blue-800',
      progressColor: 'bg-blue-500'
    }
  };

  const config = toastConfig[type] || toastConfig.info;
  const IconComponent = config.icon;

  // Handle toast lifecycle
  useEffect(() => {
    // Slide in animation
    const slideInTimer = setTimeout(() => {
      setIsVisible(true);
    }, 50);

    // Auto-dismiss timer
    let dismissTimer;
    if (duration > 0) {
      dismissTimer = setTimeout(() => {
        handleClose();
      }, duration);
    }

    return () => {
      clearTimeout(slideInTimer);
      if (dismissTimer) clearTimeout(dismissTimer);
    };
  }, [duration]);

  /**
   * Handle toast close with exit animation
   */
  const handleClose = () => {
    setIsLeaving(true);
    setTimeout(() => {
      onClose();
    }, 300); // Match animation duration
  };

  return (
    <div
      className={`
        transform transition-all duration-300 ease-in-out
        ${isVisible && !isLeaving 
          ? 'translate-x-0 opacity-100 scale-100' 
          : 'translate-x-full opacity-0 scale-95'
        }
      `}
      role="alert"
      aria-live="polite"
    >
      <div className={`
        ${config.bgColor} 
        backdrop-blur-sm 
        rounded-lg 
        border 
        shadow-lg 
        p-4 
        flex 
        items-start 
        space-x-3
        relative
        overflow-hidden
      `}>
        {/* Progress bar for auto-dismiss */}
        {duration > 0 && (
          <div 
            className={`
              absolute bottom-0 left-0 h-1 ${config.progressColor}
              animate-pulse
            `}
            style={{
              width: '100%',
              animation: `shrink ${duration}ms linear forwards`
            }}
          />
        )}

        {/* Icon */}
        <div className="flex-shrink-0">
          <IconComponent className={`w-5 h-5 ${config.iconColor}`} />
        </div>

        {/* Message */}
        <div className="flex-1 min-w-0">
          <p className={`text-sm font-medium ${config.textColor}`}>
            {message}
          </p>
        </div>

        {/* Close button */}
        <button
          onClick={handleClose}
          className={`
            flex-shrink-0 
            ${config.iconColor} 
            hover:opacity-70 
            transition-opacity 
            focus:outline-none 
            focus:ring-2 
            focus:ring-offset-2 
            focus:ring-offset-transparent
            focus:ring-current
            rounded
          `}
          aria-label="Close notification"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

Toast.propTypes = {
  id: PropTypes.string.isRequired,
  message: PropTypes.string.isRequired,
  type: PropTypes.oneOf(['success', 'error', 'warning', 'info']),
  onClose: PropTypes.func.isRequired,
  duration: PropTypes.number
};

// Add CSS animation for progress bar
const style = document.createElement('style');
style.textContent = `
  @keyframes shrink {
    from { width: 100%; }
    to { width: 0%; }
  }
`;
document.head.appendChild(style);

export default Toast;