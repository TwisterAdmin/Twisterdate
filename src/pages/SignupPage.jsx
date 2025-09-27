import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, GamepadIcon as Gamepad2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useForm } from '../hooks/useForm';
import { getPasswordStrength } from '../utils/validation';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';

/**
 * Signup Page Component
 * Handles user registration with email/password and Google OAuth
 * @returns {JSX.Element} Signup page component
 */
const SignupPage = () => {
  const navigate = useNavigate();
  const { signup, loginWithGoogle, loading, error, clearError } = useAuth();
  const { showSuccess, showError } = useToast();
  const [passwordStrength, setPasswordStrength] = useState({ score: 0, strength: 'none' });
  const [acceptTerms, setAcceptTerms] = useState(false);

  // Form validation rules
  const validationRules = {
    name: {
      required: true,
      type: 'name',
      label: 'Full Name',
      minLength: 2,
      maxLength: 50
    },
    email: {
      required: true,
      type: 'email',
      label: 'Email'
    },
    password: {
      required: true,
      type: 'password',
      label: 'Password',
      minLength: 6
    },
    confirmPassword: {
      required: true,
      label: 'Confirm Password',
      match: 'password',
      matchLabel: 'Password'
    }
  };

  // Form state management
  const {
    values,
    errors,
    handleSubmit,
    getFieldProps,
    isValid,
    handleChange
  } = useForm(
    { name: '', email: '', password: '', confirmPassword: '' },
    validationRules,
    handleSignup
  );

  // Clear auth errors when component mounts
  useEffect(() => {
    clearError();
  }, [clearError]);

  // Show auth errors as toast notifications
  useEffect(() => {
    if (error) {
      showError(error);
    }
  }, [error, showError]);

  // Update password strength when password changes
  useEffect(() => {
    if (values.password) {
      setPasswordStrength(getPasswordStrength(values.password));
    } else {
      setPasswordStrength({ score: 0, strength: 'none' });
    }
  }, [values.password]);

  /**
   * Handle form submission
   * @param {Object} formData - Form values
   */
  async function handleSignup(formData) {
    if (!acceptTerms) {
      showError('Please accept the Terms of Service and Privacy Policy');
      return;
    }

    try {
      await signup(formData);
      showSuccess('Welcome to Twister Game! 🎉');
      navigate('/dashboard');
    } catch (err) {
      // Error is handled by useEffect above
      console.error('Signup error:', err);
    }
  }

  /**
   * Handle Google OAuth signup
   */
  const handleGoogleSignup = async () => {
    try {
      await loginWithGoogle();
      showSuccess('Welcome to Twister Game! 🎉');
      navigate('/dashboard');
    } catch (err) {
      // Error is handled by useEffect above
      console.error('Google signup error:', err);
    }
  };

  /**
   * Get password strength color
   */
  const getStrengthColor = () => {
    switch (passwordStrength.strength) {
      case 'weak': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'strong': return 'bg-green-500';
      default: return 'bg-gray-300';
    }
  };

  return (
    <div className="page-container">
      <div className="min-h-screen flex items-center justify-center section-padding py-12">
        <div className="max-w-md w-full space-y-8">
          {/* Header */}
          <div className="text-center">
            {/* Logo */}
            <Link to="/" className="inline-block mb-6">
              <div className="w-20 h-20 rainbow-bg rounded-full flex items-center justify-center animate-pulse-slow shadow-2xl">
                <Gamepad2 className="w-10 h-10 text-white" />
              </div>
            </Link>

            <h1 className="text-3xl font-display font-bold rainbow-text mb-2">
              Join the Fun!
            </h1>
            <p className="text-gray-600">
              Create your account and start playing Twister
            </p>
          </div>

          {/* Signup Form */}
          <Card className="space-y-6">
            {/* Google Signup Button */}
            <Button
              variant="outline"
              size="large"
              onClick={handleGoogleSignup}
              loading={loading}
              disabled={loading}
              className="w-full border-gray-300 hover:border-gray-400"
            >
              <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Continue with Google
            </Button>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Or create account with email</span>
              </div>
            </div>

            {/* Email/Password Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name Input */}
              <Input
                {...getFieldProps('name')}
                type="text"
                label="Full Name"
                placeholder="Enter your full name"
                icon={User}
                required
                disabled={loading}
              />

              {/* Email Input */}
              <Input
                {...getFieldProps('email')}
                type="email"
                label="Email Address"
                placeholder="Enter your email"
                icon={Mail}
                required
                disabled={loading}
              />

              {/* Password Input */}
              <div>
                <Input
                  {...getFieldProps('password')}
                  type="password"
                  label="Password"
                  placeholder="Create a password"
                  icon={Lock}
                  showPasswordToggle
                  required
                  disabled={loading}
                />
                
                {/* Password Strength Indicator */}
                {values.password && (
                  <div className="mt-2">
                    <div className="flex items-center space-x-2 mb-1">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all duration-300 ${getStrengthColor()}`}
                          style={{ width: `${(passwordStrength.score / 5) * 100}%` }}
                        />
                      </div>
                      <span className={`text-xs font-medium ${
                        passwordStrength.strength === 'weak' ? 'text-red-600' :
                        passwordStrength.strength === 'medium' ? 'text-yellow-600' :
                        passwordStrength.strength === 'strong' ? 'text-green-600' :
                        'text-gray-500'
                      }`}>
                        {passwordStrength.strength === 'none' ? '' : 
                         passwordStrength.strength.charAt(0).toUpperCase() + passwordStrength.strength.slice(1)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">{passwordStrength.feedback}</p>
                  </div>
                )}
              </div>

              {/* Confirm Password Input */}
              <Input
                {...getFieldProps('confirmPassword')}
                type="password"
                label="Confirm Password"
                placeholder="Confirm your password"
                icon={Lock}
                showPasswordToggle
                required
                disabled={loading}
              />

              {/* Terms and Conditions */}
              <div className="flex items-start">
                <input
                  type="checkbox"
                  id="acceptTerms"
                  checked={acceptTerms}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                  className="h-4 w-4 text-twister-blue focus:ring-twister-blue border-gray-300 rounded mt-1"
                  disabled={loading}
                />
                <label htmlFor="acceptTerms" className="ml-2 text-sm text-gray-600">
                  I agree to the{' '}
                  <a href="#" className="text-twister-blue hover:text-twister-red transition-colors">
                    Terms of Service
                  </a>{' '}
                  and{' '}
                  <a href="#" className="text-twister-blue hover:text-twister-red transition-colors">
                    Privacy Policy
                  </a>
                </label>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                size="large"
                loading={loading}
                disabled={loading || !isValid || !acceptTerms}
                className="w-full"
              >
                Create Account
              </Button>
            </form>

            {/* Sign In Link */}
            <div className="text-center">
              <p className="text-sm text-gray-600">
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="font-medium text-twister-blue hover:text-twister-red transition-colors"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </Card>

          {/* Back to Home */}
          <div className="text-center">
            <Link
              to="/"
              className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;