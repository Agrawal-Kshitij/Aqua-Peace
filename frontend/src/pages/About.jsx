import { Droplets, Sparkles, Leaf, Award } from 'lucide-react';

function About() {
  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8 bg-white">
      <div className="mx-auto max-w-7xl">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest">About Us</p>
          <h1 className="font-display text-5xl font-bold text-primary mt-3">Pure Water, Premium Delivery</h1>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto text-lg">
            Peace Aqua brings premium Himalayan mineral water to your doorstep. 100% purified, 24x7 delivery, affordable wholesale pricing.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid gap-8 lg:grid-cols-2 mb-16">
          <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-white to-blue-50 p-8">
            <div className="flex items-center gap-3 text-primary mb-4">
              <Droplets size={24} />
              <h2 className="font-display font-bold text-xl">Our Mission</h2>
            </div>
            <p className="text-slate-600 leading-relaxed">
              To provide premium quality drinking water that's accessible to everyone. We believe pure water is not a luxury—it's a necessity. From sourcing to delivery, we maintain the highest standards of quality and purity.
            </p>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-white to-blue-50 p-8">
            <div className="flex items-center gap-3 text-primary mb-4">
              <Sparkles size={24} />
              <h2 className="font-display font-bold text-xl">Our Philosophy</h2>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Every drop tells a story. From Himalayan springs to your table, we handle every step with care and precision. Your satisfaction is our success.
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-blue-100 bg-white p-8 hover:shadow-lg transition">
            <div className="flex items-center gap-3 text-accent mb-4">
              <Award size={24} />
              <h3 className="font-display font-bold text-xl">Quality Assurance</h3>
            </div>
            <ul className="space-y-3 text-slate-600">
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold mt-1">✓</span>
                <span>Multi-stage purification process</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold mt-1">✓</span>
                <span>Lab tested and certified</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold mt-1">✓</span>
                <span>Sourced from Himalayan springs</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold mt-1">✓</span>
                <span>24/7 quality monitoring</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-white p-8 hover:shadow-lg transition">
            <div className="flex items-center gap-3 text-accent mb-4">
              <Leaf size={24} />
              <h3 className="font-display font-bold text-xl">Sustainability</h3>
            </div>
            <ul className="space-y-3 text-slate-600">
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold mt-1">✓</span>
                <span>Eco-friendly packaging</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold mt-1">✓</span>
                <span>Recyclable bottles</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold mt-1">✓</span>
                <span>Carbon-neutral delivery</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold mt-1">✓</span>
                <span>Responsible sourcing</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
