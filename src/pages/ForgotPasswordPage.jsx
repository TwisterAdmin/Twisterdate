import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, GamepadIcon as Gamepad2, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useForm } from '../hooks/useForm';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';

/**
 * Forgot Password Page Component
 * Handles password reset requests
 * @returns {JSX.Element} Forgot password page component
 */
const ForgotPasswordPage = () => {
  const { resetPassword, loading, error, clearError } = useAuth();
  const { showSuccess, showError } = useToast();
  const [emailSent, setEmailSent] = useState(false);

  // Form validation rules
  const validationRules = {
    email: {
      required: true,
      type: 'email',
      label: 'Email'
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
    { email: '' },
    validationRules,
    handleResetPassword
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
   * Handle password reset form submission
   * @param {Object} formData - Form values
   */
  async function handleResetPassword(formData) {
    try {
      await resetPassword(formData.email);
      setEmailSent(true);
      showSuccess('Password reset email sent! Check your inbox 📧');
    } catch (err) {
      // Error is handled by useEffect above
      console.error('Password reset error:', err);
    }
  }

  /**
   * Handle sending another email
   */
  const handleSendAnother = () => {
    setEmailSent(false);
  };

  if (emailSent) {
    return (
      <div className="page-container">
        <div className="min-h-screen flex items-center justify-center section-padding py-12">
          <div className="max-w-md w-full space-y-8">
            {/* Success State */}
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-500" />
              </div>
              
              <h1 className="text-3xl font-display font-bold text-gray-800 mb-2">
                Check Your Email
              </h1>
              <p className="text-gray-600 mb-8">
                We've sent a password reset link to <strong>{values.email}</strong>
              </p>
            </div>

            <Card className="text-center space-y-6">
              <div className="space-y-4">
                <p className="text-sm text-gray-600">
                  Didn't receive the email? Check your spam folder or try again.
                </p>
                
                <div className="flex flex-col space-y-3">
                  <Button
                    variant="outline"
                    onClick={handleSendAnother}
                    disabled={loading}
                  >
                    Send Another Email
                  </Button>
                  
                  <Link to="/login">
                    <Button variant="ghost" className="w-full">
                      Back to Sign In
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>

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
  }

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

            <h1 className="text-3xl font-display font-bold text-gray-800 mb-2">
              Forgot Password?
            </h1>
            <p className="text-gray-600">
              No worries! Enter your email and we'll send you a reset link
            </p>
          </div>

          {/* Reset Form */}
          <Card className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Input */}
              <Input
                {...getFieldProps('email')}
                type="email"
                label="Email Address"
                placeholder="Enter your email address"
                icon={Mail}
                required
                disabled={loading}
                helperText="We'll send a password reset link to this email"
              />

              {/* Submit Button */}
              <Button
                type="submit"
                size="large"
                loading={loading}
                disabled={loading || !isValid}
                className="w-full"
              >
                Send Reset Link
              </Button>
            </form>

            {/* Back to Login */}
            <div className="text-center">
              <Link
                to="/login"
                className="inline-flex items-center text-sm text-twister-blue hover:text-twister-red transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-1" />
                Back to Sign In
              </Link>
            </div>
          </Card>

          {/* Additional Help */}
          <Card variant="flat" className="text-center">
            <h3 className="font-semibold text-gray-800 mb-2">Need More Help?</h3>
            <p className="text-sm text-gray-600 mb-4">
              If you're still having trouble accessing your account, our support team is here to help.
            </p>
            <Button variant="ghost" size="small">
              Contact Support
            </Button>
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

export default ForgotPasswordPage;