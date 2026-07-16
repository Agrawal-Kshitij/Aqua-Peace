import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import authService from '../services/auth.service';

function Signup() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    password: '',
    confirmPassword: '',
  });
  const [formErrors, setFormErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.fullName.trim()) {
      errors.fullName = 'Full name is required';
    } else if (formData.fullName.trim().length < 2) {
      errors.fullName = 'Full name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(formData.email)) {
      errors.email = 'Please provide a valid email';
    }

    if (!formData.phoneNumber.trim()) {
      errors.phoneNumber = 'Phone number is required';
    } else if (!/^[0-9]{10}$/.test(formData.phoneNumber)) {
      errors.phoneNumber = 'Phone number must be 10 digits';
    }

    if (!formData.password.trim()) {
      errors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }

    if (!formData.confirmPassword.trim()) {
      errors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      const response = await authService.signup(
        formData.fullName,
        formData.email,
        formData.phoneNumber,
        formData.password,
        formData.confirmPassword
      );

      if (response.data.success) {
        const { user, accessToken, refreshToken } = response.data.data;
        authService.saveTokens(accessToken, refreshToken);
        authService.saveUser(user);
        navigate('/');
      }
    } catch (err) {
      setError(err.message || 'Signup failed. Please try again.');
      console.error('Signup error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl rounded-[2.5rem] border border-slate-200/70 bg-white/80 p-8 shadow-sm sm:p-10">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-600">Create account</p>
          <h1 className="mt-4 font-display text-3xl font-semibold text-slate-900">Design your delivery experience from day one.</h1>
          <p className="mt-4 text-base leading-8 text-slate-600">Join Peace Aqua to access private delivery plans, order history, and a calm premium experience.</p>
        </div>

        {error && (
          <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-8 grid gap-5 md:grid-cols-2">
          <label className="text-sm font-medium text-slate-700">
            Full Name
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className={`mt-2 w-full rounded-2xl border ${formErrors.fullName ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-slate-50'} px-4 py-3 outline-none focus:border-brand-500`}
              placeholder="Your full name"
            />
            {formErrors.fullName && <p className="text-red-600 text-xs mt-1">{formErrors.fullName}</p>}
          </label>

          <label className="text-sm font-medium text-slate-700">
            Email
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`mt-2 w-full rounded-2xl border ${formErrors.email ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-slate-50'} px-4 py-3 outline-none focus:border-brand-500`}
              placeholder="you@example.com"
            />
            {formErrors.email && <p className="text-red-600 text-xs mt-1">{formErrors.email}</p>}
          </label>

          <label className="text-sm font-medium text-slate-700">
            Phone Number
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              className={`mt-2 w-full rounded-2xl border ${formErrors.phoneNumber ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-slate-50'} px-4 py-3 outline-none focus:border-brand-500`}
              placeholder="10-digit phone number"
            />
            {formErrors.phoneNumber && <p className="text-red-600 text-xs mt-1">{formErrors.phoneNumber}</p>}
          </label>

          <label className="text-sm font-medium text-slate-700">
            Password
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={`mt-2 w-full rounded-2xl border ${formErrors.password ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-slate-50'} px-4 py-3 outline-none focus:border-brand-500`}
              placeholder="Create a password"
            />
            {formErrors.password && <p className="text-red-600 text-xs mt-1">{formErrors.password}</p>}
          </label>

          <label className="text-sm font-medium text-slate-700">
            Confirm Password
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className={`mt-2 w-full rounded-2xl border ${formErrors.confirmPassword ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-slate-50'} px-4 py-3 outline-none focus:border-brand-500`}
              placeholder="Confirm password"
            />
            {formErrors.confirmPassword && <p className="text-red-600 text-xs mt-1">{formErrors.confirmPassword}</p>}
          </label>

          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating account...' : 'Create account'}
              <ArrowRight size={16} />
            </button>
            <p className="mt-4 text-sm text-slate-600">
              Already a member? <Link to="/login" className="font-semibold text-brand-700 hover:text-brand-800">Sign in</Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Signup;
