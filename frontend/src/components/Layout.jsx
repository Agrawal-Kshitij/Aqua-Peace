import { motion } from 'framer-motion';
import { Menu, X, Sparkles, ShoppingBag, UserCircle2, LogOut, Settings, ShoppingCart as Orders } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import authService from '../services/auth.service';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Products', path: '/products' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export function Layout({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const loggedInUser = authService.getUser();
    setUser(loggedInUser);
  }, [location.pathname]);

  const handleLogout = async () => {
    try {
      await authService.logout();
      setUser(null);
      setIsUserMenuOpen(false);
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-transparent text-primary">
      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 shadow-lg backdrop-blur-xl border-b border-blue-100' : 'bg-white/50 backdrop-blur-sm'}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3">
            <div className="rounded-2xl bg-gradient-to-br from-primary to-secondary p-2.5 text-white shadow-premium">
              <Sparkles size={18} />
            </div>
            <div>
              <p className="font-display text-lg font-semibold tracking-tight text-primary">Peace Aqua</p>
              <p className="text-xs text-slate-500">Pure Water Delivered</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition ${isActive ? 'text-primary font-bold' : 'text-slate-600 hover:text-primary'}`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/cart" className="hidden rounded-full border border-blue-200 bg-white/80 p-2.5 text-primary shadow-sm transition hover:border-accent hover:text-accent hover:bg-accent/10 sm:inline-flex">
              <ShoppingBag size={18} />
            </Link>

            {user ? (
              <div className="relative hidden sm:block">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-2 text-sm font-medium text-primary shadow-sm transition hover:border-accent hover:bg-accent/10"
                >
                  <UserCircle2 size={18} />
                  <span className="hidden md:inline">{user.fullName?.split(' ')[0]}</span>
                </button>

                {isUserMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute right-0 mt-2 w-48 rounded-lg border border-blue-200 bg-white shadow-lg z-50"
                  >
                    <div className="px-4 py-3 border-b border-blue-100">
                      <p className="text-sm font-medium text-primary">{user.fullName}</p>
                      <p className="text-xs text-slate-500">{user.email}</p>
                    </div>
                    <Link
                      to="/profile"
                      onClick={() => setIsUserMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-blue-50"
                    >
                      <Settings size={16} />
                      Profile
                    </Link>
                    <Link
                      to="/orders"
                      onClick={() => setIsUserMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-blue-50"
                    >
                      <Orders size={16} />
                      My Orders
                    </Link>
                    {user.role === 'admin' && (
                      <Link
                        to="/admin"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 border-t border-blue-100 hover:bg-blue-50 text-accent font-medium"
                      >
                        <Settings size={16} />
                        Admin Panel
                      </Link>
                    )}
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 border-t border-blue-100 hover:bg-red-50"
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </motion.div>
                )}
              </div>
            ) : (
              <Link to="/login" className="hidden rounded-full border border-blue-200 bg-white/80 p-2.5 text-primary shadow-sm transition hover:border-accent hover:text-accent hover:bg-accent/10 sm:inline-flex">
                <UserCircle2 size={18} />
              </Link>
            )}

            <button className="rounded-full border border-blue-200 bg-white/80 p-2.5 text-primary shadow-sm transition hover:border-accent hover:text-accent md:hidden" onClick={() => setIsOpen((v) => !v)}>
              {isOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="border-t border-blue-100 bg-white/95 px-4 py-4 shadow-lg md:hidden">
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <NavLink key={item.path} to={item.path} className="rounded-2xl px-3 py-2 text-sm font-medium text-primary hover:bg-blue-50">
                  {item.name}
                </NavLink>
              ))}
              <Link to="/cart" className="rounded-2xl px-3 py-2 text-sm font-medium text-primary hover:bg-blue-50">Cart</Link>
              {user ? (
                <>
                  <Link to="/profile" className="rounded-2xl px-3 py-2 text-sm font-medium text-primary hover:bg-blue-50">Profile</Link>
                  <Link to="/orders" className="rounded-2xl px-3 py-2 text-sm font-medium text-primary hover:bg-blue-50">My Orders</Link>
                  {user.role === 'admin' && (
                    <Link to="/admin" className="rounded-2xl px-3 py-2 text-sm font-medium text-accent hover:bg-blue-50">Admin Panel</Link>
                  )}
                  <button onClick={handleLogout} className="rounded-2xl px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 text-left">
                    Logout
                  </button>
                </>
              ) : (
                <Link to="/login" className="rounded-2xl px-3 py-2 text-sm font-medium text-primary hover:bg-blue-50">Login</Link>
              )}
            </div>
          </motion.div>
        )}
      </header>

      <main>{children}</main>

      <footer className="border-t border-blue-100 bg-gradient-to-br from-white to-blue-50 px-4 py-12 backdrop-blur-xl sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
          <div>
            <p className="font-display text-xl font-bold text-primary">Peace Aqua</p>
            <p className="mt-3 max-w-sm text-sm leading-7 text-slate-600">Premium Himalayan mineral water. 100% purified. 24x7 delivery. Perfect for homes, offices, restaurants, and events.</p>
          </div>
          <div>
            <p className="font-semibold text-primary">Explore</p>
            <div className="mt-3 flex flex-col gap-2 text-sm text-slate-600">
              <Link to="/products" className="hover:text-accent transition">Products</Link>
              <Link to="/about" className="hover:text-accent transition">About</Link>
              <Link to="/contact" className="hover:text-accent transition">Contact</Link>
            </div>
          </div>
          <div>
            <p className="font-semibold text-primary">Get in Touch</p>
            <p className="mt-3 text-sm text-slate-600">hello@peaceaqua.com</p>
            <p className="text-sm text-slate-600">+91 XXXX-XXX-XXX</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
