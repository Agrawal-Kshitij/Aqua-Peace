import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe2, Sparkles, BadgeCheck, Droplets } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { SectionHeading } from '../components/SectionHeading';
import { features, testimonials } from '../data/mockData';
import { productAPI } from '../services/api';

// Skeleton Card Component
const SkeletonCard = () => (
  <div className="h-96 rounded-[2rem] border border-slate-200/70 bg-slate-100 animate-pulse" />
);

// Sample data - replace with your actual data
const steps = [
  "Browse our selection and place your order online",
  "We prepare and quality check your bottles",
  "Cold chain delivery to your doorstep",
  "Repeat orders on your preferred schedule"
];

const faqs = [
  {
    question: "How is the water purified?",
    answer: "We use a 7-stage filtration process including RO, UV, and mineral balancing."
  },
  {
    question: "What's the minimum order?",
    answer: "Our minimum wholesale order is 10 boxes. Bulk discounts available."
  },
  {
    question: "Do you deliver everywhere?",
    answer: "We currently serve 18 cities. Check availability at checkout."
  }
];

export default function Home() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      const response = await productAPI.getAll(1, 3);
      if (response.data && response.data.data && response.data.data.products) {
        setProducts(response.data.data.products);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      setProducts([]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="font-display text-4xl font-bold text-primary">Pure Water, Premium Delivery</h1>
          <p className="mt-6 text-lg text-slate-600">Peace Aqua brings premium packaged water to modern homes.</p>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild>
              <Link to="/products">Shop Now <ArrowRight size={16} /></Link>
            </Button>
            <Button asChild variant="secondary">
              <Link to="/about">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8 bg-white">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Features" title="Why Choose Peace Aqua?" />
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.id} className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
                <h3 className="font-semibold text-primary">{feature.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Products" title="Our Wholesale Offerings" />
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {products.map((product) => (
              <div key={product._id} className="rounded-2xl border border-blue-100 bg-white p-8 shadow-soft">
                <h3 className="font-display text-2xl font-bold text-primary">{product.name}</h3>
                <p className="mt-2 text-sm text-slate-600">Box: {product.bottlesPerBox} bottles</p>
                <p className="mt-4 text-lg font-semibold">₹{product.wholesalePrice}/box</p>
                <Button asChild className="mt-6 w-full">
                  <Link to={`/products/${product._id}`}>View Details</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading 
            eyebrow="Why Peace Aqua" 
            title="Crafted for people who notice the details" 
            description="From source to delivery, every interaction feels calm, precise, and quietly luxurious." 
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {features.map((feature, index) => (
              <motion.div 
                key={feature.id} 
                initial={{ opacity: 0, y: 16 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                transition={{ delay: index * 0.08 }} 
                className="rounded-[1.75rem] border border-slate-200/70 bg-white/80 p-7 shadow-sm backdrop-blur"
              >
                <div className="mb-4 inline-flex rounded-2xl bg-blue-50 p-3 text-blue-700">
                  {index === 0 ? <Globe2 size={18} /> : index === 1 ? <Sparkles size={18} /> : <BadgeCheck size={18} />}
                </div>
                <h3 className="font-display text-xl font-semibold text-slate-900">{feature.name}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Grid */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading 
            eyebrow="Featured Products" 
            title="Selectable formats for every ritual" 
            description="Minimal packaging, elevated taste, and the kind of experience that feels effortless." 
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {isLoading
              ? Array.from({ length: 3 }).map((_, index) => <SkeletonCard key={index} />)
              : products.map((product) => (
                  <motion.article 
                    key={product._id} 
                    whileHover={{ y: -6, scale: 1.01 }} 
                    className="group overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white/80 shadow-sm backdrop-blur"
                  >
                    <img 
                      src={product.cloudinary_url || product.image || 'https://via.placeholder.com/400x300'} 
                      alt={product.name} 
                      className="h-56 w-full object-cover transition duration-700 group-hover:scale-105" 
                    />
                    <div className="p-6">
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
                          {product.bottleSize}
                        </span>
                        <span className="text-sm text-slate-500">{product.isAvailable ? 'Available' : 'Out of Stock'}</span>
                      </div>
                      <h3 className="mt-4 font-display text-xl font-semibold">{product.name}</h3>
                      <p className="mt-2 text-sm text-slate-600">{product.description}</p>
                      <p className="mt-4 text-sm leading-7 text-slate-600">
                        <strong>MRP:</strong> ₹{product.mrpPerBottle}/bottle | <strong>Wholesale:</strong> ₹{product.wholesalePrice}/box
                      </p>
                      <div className="mt-6 flex items-center justify-between">
                        <p className="text-lg font-semibold text-slate-900">₹{product.wholesalePrice}</p>
                        <Link 
                          to={`/products/${product._id}`} 
                          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700"
                        >
                          View details <ArrowRight size={16} />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                ))}
          </div>
        </div>
      </section>

      {/* Delivery Process Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] border border-slate-200/70 bg-gradient-to-br from-white via-blue-50/60 to-cyan-50/70 p-8 shadow-soft sm:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <SectionHeading eyebrow="Delivery Process" title="Simple from first sip to repeat order" align="left" />
              <div className="mt-8 space-y-4">
                {steps.map((step, index) => (
                  <div key={index} className="flex items-start gap-4 rounded-2xl border border-white/70 bg-white/70 p-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
                      0{index + 1}
                    </div>
                    <p className="text-sm leading-7 text-slate-700">{step}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[2rem] border border-white/70 bg-white/70 p-8 shadow-sm">
              <div className="flex items-center gap-3 text-blue-700">
                <Droplets size={18} />
                <p className="text-sm font-semibold uppercase tracking-[0.25em]">Quality Assurance</p>
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold text-slate-900">
                Every bottle is inspected for purity, seal, and presentation.
              </h3>
              <p className="mt-4 text-sm leading-8 text-slate-600">
                Our in-house quality team tracks production, storage, and transit conditions to preserve freshness from purification to your door.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-900 p-4 text-white">
                  <p className="text-sm text-cyan-200">Lab tested</p>
                  <p className="mt-2 text-2xl font-semibold">24/7</p>
                </div>
                <div className="rounded-2xl bg-blue-600 p-4 text-white">
                  <p className="text-sm text-cyan-50">Cold chain</p>
                  <p className="mt-2 text-2xl font-semibold">Protected</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Testimonials" title="Trusted by elegant homes and modern teams" />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((item) => (
              <div key={item.author} className="rounded-[1.75rem] border border-slate-200/70 bg-white/80 p-7 shadow-sm">
                <p className="text-base leading-8 text-slate-700">"{item.quote}"</p>
                <div className="mt-6">
                  <p className="font-semibold text-slate-900">{item.author}</p>
                  <p className="text-sm text-slate-500">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] border border-slate-200/70 bg-white/80 p-8 shadow-sm sm:p-12">
          <SectionHeading eyebrow="FAQ" title="Questions, answered with calm clarity" />
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {faqs.map((faq, index) => (
              <div key={index} className="rounded-[1.5rem] border border-slate-200/70 bg-slate-50/70 p-6">
                <h3 className="font-semibold text-slate-900">{faq.question}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 rounded-[2.5rem] border border-slate-200/70 bg-slate-900 p-8 text-white shadow-soft lg:grid-cols-[1fr_0.9fr] sm:p-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200">Contact</p>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
              A refined line for private and corporate orders.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-8 text-slate-300">
              Tell us the cadence, volume, and location. We'll design a delivery plan that feels effortless.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="secondary" size="default" className="bg-white text-slate-900 hover:bg-slate-100">
                <Link to="/contact">Start a conversation</Link>
              </Button>
              <Button asChild variant="secondary" size="default" className="border-white/20 bg-transparent text-white hover:bg-white/10">
                <Link to="/signup">Create account</Link>
              </Button>
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/10 p-6 backdrop-blur">
            <div className="h-48 rounded-[1.5rem] border border-dashed border-white/20 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.18),_transparent_60%)]" />
            <div className="mt-6 flex items-center justify-between text-sm text-slate-300">
              <span>Service available in 18 cities</span>
              <span>Mon–Sun 6am–10pm</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
