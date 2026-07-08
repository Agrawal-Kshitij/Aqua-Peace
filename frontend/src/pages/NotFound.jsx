import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="px-4 py-24 text-center sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl rounded-[2.5rem] border border-slate-200/70 bg-white/80 p-10 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-600">404</p>
        <h1 className="mt-4 font-display text-4xl font-semibold text-slate-900">The page you’re looking for isn’t here.</h1>
        <p className="mt-4 text-base leading-8 text-slate-600">The experience may have shifted. Return to the homepage to continue browsing Peace Aqua.</p>
        <Link to="/" className="mt-8 inline-flex rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white">Go home</Link>
      </div>
    </div>
  );
}

export default NotFound;
