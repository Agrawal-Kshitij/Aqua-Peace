import { useState } from 'react';
import { ArrowRight, Lock, Mail } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import authService from '../services/auth.service';

function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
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

    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(formData.email)) {
      errors.email = 'Please provide a valid email';
    }

    if (!formData.password.trim()) {
      errors.password = 'Password is required';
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
      const response = await authService.login(formData.email, formData.password);

      if (response.data.success) {
        const { user, accessToken, refreshToken } = response.data.data;
        authService.saveTokens(accessToken, refreshToken);
        authService.saveUser(user);
        navigate('/');
      }
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-5xl flex-col overflow-hidden rounded-[2.5rem] border border-slate-200/70 bg-white/80 shadow-sm lg:flex-row">
        <div className="flex-1 bg-gradient-to-br from-brand-600 to-cyan-500 p-8 text-white">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-50">Welcome back</p>
          <h1 className="mt-4 font-display text-3xl font-semibold">Sign in to manage your orders and preferences.</h1>
          <p className="mt-4 max-w-md text-sm leading-8 text-cyan-50/90">Secure access for members who want a tailored delivery experience.</p>
        </div>
        <div className="flex-1 p-8">
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="block text-sm font-medium text-slate-700">
              Email
              <div className={`mt-2 flex items-center gap-3 rounded-2xl border ${formErrors.email ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-slate-50'} px-4 py-3`}>
                <Mail size={16} className={formErrors.email ? 'text-red-500' : 'text-slate-500'} />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-transparent outline-none"
                  placeholder="you@example.com"
                />
              </div>
              {formErrors.email && <p className="text-red-600 text-xs mt-1">{formErrors.email}</p>}
            </label>

            <label className="block text-sm font-medium text-slate-700">
              Password
              <div className={`mt-2 flex items-center gap-3 rounded-2xl border ${formErrors.password ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-slate-50'} px-4 py-3`}>
                <Lock size={16} className={formErrors.password ? 'text-red-500' : 'text-slate-500'} />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full bg-transparent outline-none"
                  placeholder="••••••••"
                />
              </div>
              {formErrors.password && <p className="text-red-600 text-xs mt-1">{formErrors.password}</p>}
            </label>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Signing in...' : 'Continue'}
              <ArrowRight size={16} />
            </button>
          </form>

          <p className="mt-6 text-sm text-slate-600">
            New to Peace Aqua? <Link to="/signup" className="font-semibold text-brand-700 hover:text-brand-800">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
