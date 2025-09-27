/**
 * Validation utilities for form inputs and user data
 */

/**
 * Validate email address format
 * @param {string} email - Email to validate
 * @returns {boolean} True if valid email format
 */
export const validateEmail = (email) => {
  if (!email || typeof email !== 'string') return false;
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
};

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {boolean} True if password meets minimum requirements
 */
export const validatePassword = (password) => {
  if (!password || typeof password !== 'string') return false;
  
  // Minimum 6 characters
  return password.length >= 6;
};

/**
 * Get password strength score and feedback
 * @param {string} password - Password to analyze
 * @returns {Object} Strength score and feedback
 */
export const getPasswordStrength = (password) => {
  if (!password) {
    return { score: 0, feedback: 'Password is required', strength: 'none' };
  }

  let score = 0;
  const feedback = [];

  // Length check
  if (password.length >= 8) {
    score += 2;
  } else if (password.length >= 6) {
    score += 1;
    feedback.push('Use at least 8 characters for better security');
  } else {
    feedback.push('Password must be at least 6 characters');
  }

  // Character variety checks
  if (/[a-z]/.test(password)) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  // Bonus for length
  if (password.length >= 12) score += 1;

  // Determine strength level
  let strength;
  if (score < 3) {
    strength = 'weak';
    feedback.push('Add uppercase letters, numbers, or symbols');
  } else if (score < 5) {
    strength = 'medium';
    feedback.push('Good! Consider adding more character variety');
  } else {
    strength = 'strong';
    feedback.push('Excellent password strength!');
  }

  return {
    score: Math.min(score, 5),
    feedback: feedback.join('. '),
    strength
  };
};

/**
 * Validate name format
 * @param {string} name - Name to validate
 * @returns {boolean} True if valid name
 */
export const validateName = (name) => {
  if (!name || typeof name !== 'string') return false;
  
  const trimmedName = name.trim();
  
  // Must be at least 2 characters and contain only letters, spaces, hyphens, apostrophes
  const nameRegex = /^[a-zA-Z\s\-']{2,50}$/;
  return nameRegex.test(trimmedName);
};

/**
 * Validate phone number format
 * @param {string} phone - Phone number to validate
 * @returns {boolean} True if valid phone format
 */
export const validatePhone = (phone) => {
  if (!phone || typeof phone !== 'string') return false;
  
  // Remove all non-digit characters
  const digitsOnly = phone.replace(/\D/g, '');
  
  // Must be 10-15 digits
  return digitsOnly.length >= 10 && digitsOnly.length <= 15;
};

/**
 * Validate age (must be 13 or older for account creation)
 * @param {string|Date} birthDate - Birth date to validate
 * @returns {Object} Validation result with age and validity
 */
export const validateAge = (birthDate) => {
  if (!birthDate) {
    return { isValid: false, age: null, message: 'Birth date is required' };
  }

  const birth = new Date(birthDate);
  const today = new Date();
  
  if (isNaN(birth.getTime())) {
    return { isValid: false, age: null, message: 'Invalid birth date' };
  }

  if (birth > today) {
    return { isValid: false, age: null, message: 'Birth date cannot be in the future' };
  }

  // Calculate age
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }

  const isValid = age >= 13;
  const message = isValid ? 'Valid age' : 'Must be at least 13 years old';

  return { isValid, age, message };
};

/**
 * Validate URL format
 * @param {string} url - URL to validate
 * @returns {boolean} True if valid URL
 */
export const validateUrl = (url) => {
  if (!url || typeof url !== 'string') return false;
  
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

/**
 * Sanitize string input to prevent XSS
 * @param {string} input - String to sanitize
 * @returns {string} Sanitized string
 */
export const sanitizeString = (input) => {
  if (!input || typeof input !== 'string') return '';
  
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .substring(0, 1000); // Limit length
};

/**
 * Validate form data object
 * @param {Object} data - Form data to validate
 * @param {Object} rules - Validation rules
 * @returns {Object} Validation result
 */
export const validateForm = (data, rules) => {
  const errors = {};
  let isValid = true;

  Object.keys(rules).forEach(field => {
    const value = data[field];
    const rule = rules[field];

    if (rule.required && (!value || (typeof value === 'string' && !value.trim()))) {
      errors[field] = `${rule.label || field} is required`;
      isValid = false;
      return;
    }

    if (value && rule.type) {
      switch (rule.type) {
        case 'email':
          if (!validateEmail(value)) {
            errors[field] = 'Please enter a valid email address';
            isValid = false;
          }
          break;
        case 'password':
          if (!validatePassword(value)) {
            errors[field] = 'Password must be at least 6 characters';
            isValid = false;
          }
          break;
        case 'name':
          if (!validateName(value)) {
            errors[field] = 'Please enter a valid name';
            isValid = false;
          }
          break;
        case 'phone':
          if (!validatePhone(value)) {
            errors[field] = 'Please enter a valid phone number';
            isValid = false;
          }
          break;
        case 'url':
          if (!validateUrl(value)) {
            errors[field] = 'Please enter a valid URL';
            isValid = false;
          }
          break;
      }
    }

    if (value && rule.minLength && value.length < rule.minLength) {
      errors[field] = `${rule.label || field} must be at least ${rule.minLength} characters`;
      isValid = false;
    }

    if (value && rule.maxLength && value.length > rule.maxLength) {
      errors[field] = `${rule.label || field} must be no more than ${rule.maxLength} characters`;
      isValid = false;
    }

    if (rule.match && data[rule.match] !== value) {
      errors[field] = `${rule.label || field} must match ${rule.matchLabel || rule.match}`;
      isValid = false;
    }
  });

  return { isValid, errors };
};

/**
 * Debounce function for input validation
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};