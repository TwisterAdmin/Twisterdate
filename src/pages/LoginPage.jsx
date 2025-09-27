import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, GamepadIcon as Gamepad2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useForm } from '../hooks/useForm';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';

/**
 * Login Page Component
 * Handles user authentication with email/password and Google OAuth
 * @returns {JSX.Element} Login page component
 */
const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, loginWithGoogle, loading, error, clearError } = useAuth();
  const { showSuccess, showError } = useToast();
  const [rememberMe, setRememberMe] = useState(false);

  // Get redirect path from location state
  const from = location.state?.from?.pathname || '/dashboard';

  // Form validation rules
  const validationRules = {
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
    }
  };

  // Form state management
  const {
    values,
    errors,
    handleSubmit,
    getFieldProps,
    isValid
  } = useForm(
    { email: '', password: '' },
    validationRules,
    handleLogin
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

  /**
   * Handle form submission
   * @param {Object} formData - Form values
   */
  async function handleLogin(formData) {
    try {
      await login(formData.email, formData.password, rememberMe);
      showSuccess('Welcome back! 🎮');
      navigate(from, { replace: true });
    } catch (err) {
      // Error is handled by useEffect above
      console.error('Login error:', err);
    }
  }

  /**
   * Handle Google OAuth login
   */
  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();
      showSuccess('Welcome to Twister Game! 🎉');
      navigate(from, { replace: true });
    } catch (err) {
      // Error is handled by useEffect above
      console.error('Google login error:', err);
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
              Welcome Back!
            </h1>
            <p className="text-gray-600">
              Sign in to continue your Twister adventure
            </p>
          </div>

          {/* Login Form */}
          <Card className="space-y-6">
            {/* Google Login Button */}
            <Button
              variant="outline"
              size="large"
              onClick={handleGoogleLogin}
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
                <span className="px-2 bg-white text-gray-500">Or continue with email</span>
              </div>
            </div>

            {/* Email/Password Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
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
              <Input
                {...getFieldProps('password')}
                type="password"
                label="Password"
                placeholder="Enter your password"
                icon={Lock}
                showPasswordToggle
                required
                disabled={loading}
              />

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 text-twister-blue focus:ring-twister-blue border-gray-300 rounded"
                    disabled={loading}
                  />
                  <span className="ml-2 text-sm text-gray-600">Remember me</span>
                </label>

                <Link
                  to="/forgot-password"
                  className="text-sm text-twister-blue hover:text-twister-red transition-colors"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                size="large"
                loading={loading}
                disabled={loading || !isValid}
                className="w-full"
              >
                Sign In
              </Button>
            </form>

            {/* Sign Up Link */}
            <div className="text-center">
              <p className="text-sm text-gray-600">
                Don't have an account?{' '}
                <Link
                  to="/signup"
                  className="font-medium text-twister-blue hover:text-twister-red transition-colors"
                >
                  Sign up for free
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

export default LoginPage;