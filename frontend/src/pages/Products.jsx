import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Filter, Search, Loader, ShoppingCart, Check } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { productAPI } from '../services/api';
import cartService from '../services/cart.service';

function Products() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [addedToCart, setAddedToCart] = useState({});
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await productAPI.getAll(1, 10);
      if (response.data && response.data.data && response.data.data.products) {
        setProducts(response.data.data.products);
      }
    } catch (err) {
      setError('Failed to fetch products. Please try again later.');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product) => {
    cartService.addToCart(product, 1);
    setAddedToCart((prev) => ({
      ...prev,
      [product._id]: true,
    }));
    setToastMessage(`${product.name} added to cart!`);

    // Reset after 2 seconds
    setTimeout(() => {
      setAddedToCart((prev) => ({
        ...prev,
        [product._id]: false,
      }));
      setToastMessage('');
    }, 2000);
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (loading) {
    return (
      <div className="px-4 py-16 sm:px-6 lg:px-8 bg-white min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader className="animate-spin text-primary" size={48} />
          <p className="text-slate-600">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8 bg-white">
      <div className="mx-auto max-w-7xl">
        {toastMessage && (
          <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-pulse">
            <Check size={18} />
            {toastMessage}
          </div>
        )}

        <div className="text-center mb-12">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest">Our Products</p>
          <h1 className="font-display text-5xl font-bold text-primary mt-3">Premium Packaged Water</h1>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto">Wholesale boxes of premium Himalayan mineral water. Choose your size and order today.</p>
        </div>

        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-blue-100 bg-blue-50/50 p-4 shadow-sm md:flex-row md:items-center md:justify-between">
          <label className="flex items-center gap-3 rounded-full border border-blue-200 bg-white px-4 py-3 text-sm text-slate-600">
            <Search size={16} />
            <input className="w-full bg-transparent outline-none" placeholder="Search products..." />
          </label>
          <button className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-3 text-sm font-semibold text-primary hover:bg-blue-50 transition">
            <Filter size={16} /> Filter
          </button>
        </div>

        {error && (
          <div className="mt-8 p-4 rounded-lg bg-red-50 border border-red-200">
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}

        {products.length === 0 ? (
          <div className="mt-10 text-center">
            <p className="text-slate-600">No products available at the moment.</p>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {products.map((product) => (
              <motion.article
                key={product._id}
                whileHover={{ y: -8 }}
                className="rounded-3xl overflow-hidden border border-blue-100 bg-white shadow-lg hover:shadow-2xl transition group"
              >
                <div className="relative overflow-hidden h-80 bg-gradient-to-br from-blue-100 to-blue-50">
                  <img
                    src={product.cloudinary_url || product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x300?text=Image+Error';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
                </div>

                <div className="p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-accent font-semibold text-sm uppercase tracking-widest">Peace Aqua</p>
                      <h3 className="font-display text-2xl font-bold text-primary mt-1">{product.name}</h3>
                    </div>
                    <span className="rounded-full bg-accent/10 text-accent px-3 py-1 text-xs font-semibold">
                      {product.isAvailable ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>

                  <p className="text-slate-600 text-sm mb-6">{product.description}</p>

                  <div className="grid grid-cols-2 gap-4 mb-6 p-4 rounded-2xl bg-blue-50">
                    <div>
                      <p className="text-slate-600 text-xs uppercase tracking-widest">Wholesale Price</p>
                      <p className="font-display text-2xl font-bold text-primary">₹{product.wholesalePrice}</p>
                    </div>
                    <div>
                      <p className="text-slate-600 text-xs uppercase tracking-widest">Per Box</p>
                      <p className="text-slate-600 text-sm">{product.bottlesPerBox} bottles</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-3 rounded-lg bg-blue-50">
                      <p className="text-slate-600 text-xs mb-1">MRP per bottle</p>
                      <p className="font-semibold text-primary">₹{product.mrpPerBottle}</p>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-blue-50">
                      <p className="text-slate-600 text-xs mb-1">Size</p>
                      <p className="font-semibold text-primary">{product.bottleSize}</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => handleAddToCart(product)}
                      disabled={!product.isAvailable}
                      className={`flex-1 inline-flex items-center justify-center gap-2 rounded-full font-semibold py-3 transition ${
                        addedToCart[product._id]
                          ? 'bg-green-500 text-white'
                          : product.isAvailable
                          ? 'bg-accent text-white hover:bg-accent/90'
                          : 'bg-gray-300 text-gray-600 cursor-not-allowed'
                      }`}
                    >
                      {addedToCart[product._id] ? (
                        <>
                          <Check size={18} /> Added
                        </>
                      ) : (
                        <>
                          <ShoppingCart size={18} /> Add to Cart
                        </>
                      )}
                    </button>
                    <Link
                      to={`/products/${product._id}`}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-primary text-white px-6 py-3 font-semibold hover:bg-blue-700 transition"
                    >
                      View Details <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <button
            onClick={handleCheckout}
            className="bg-primary hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full text-lg transition"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Products;
