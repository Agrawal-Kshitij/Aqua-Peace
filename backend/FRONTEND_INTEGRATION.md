# Frontend-Backend Integration Guide

Guide to connect your React frontend with the Peace Aqua backend API.

## Prerequisites

- Backend running on `http://localhost:5000`
- Frontend running on `http://localhost:3001`
- MongoDB connected

## Environment Setup

### Backend (.env)

```env
CORS_ORIGIN=http://localhost:3001
```

### Frontend (.env or vite.config.js)

Add API base URL:

```javascript
// In your frontend .env or .env.local
VITE_API_URL=http://localhost:5000
```

## Frontend Integration

### 1. Create API Service

Create `src/services/api.js` in your frontend:

```javascript
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // For future cookie-based auth
});

export const productAPI = {
  // Get all products with filters
  getAll: (page = 1, limit = 10, filters = {}) => 
    api.get('/products', {
      params: { page, limit, ...filters }
    }),

  // Get single product
  getById: (id) => 
    api.get(`/products/${id}`),

  // Get products by category
  getByCategory: (category, limit = 10) => 
    api.get(`/products/category/${category}`, {
      params: { limit }
    }),

  // Create product (admin)
  create: (data) => 
    api.post('/products', data),

  // Update product (admin)
  update: (id, data) => 
    api.put(`/products/${id}`, data),

  // Delete product (admin)
  delete: (id) => 
    api.delete(`/products/${id}`),
};

export default api;
```

### 2. Use in React Components

#### Display All Products

```javascript
import { useEffect, useState } from 'react';
import { productAPI } from '@/services/api';

export function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({});

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const response = await productAPI.getAll(1, 10);
        setProducts(response.data.data.products);
        setPagination(response.data.data.pagination);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {products.map(product => (
        <div key={product._id} className="product-card">
          <h3>{product.name}</h3>
          <p>₹{product.wholesalePrice}/box</p>
          <p>Stock: {product.stock}</p>
        </div>
      ))}
    </div>
  );
}
```

#### Get Product by Category

```javascript
export function PremiumProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchPremium = async () => {
      try {
        const response = await productAPI.getByCategory('premium', 10);
        setProducts(response.data.data);
      } catch (error) {
        console.error('Error:', error);
      }
    };

    fetchPremium();
  }, []);

  return (
    <div>
      {products.map(product => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}
```

#### Get Single Product

```javascript
import { useParams } from 'react-router-dom';

export function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await productAPI.getById(id);
        setProduct(response.data.data);
      } catch (error) {
        console.error('Error:', error);
      }
    };

    if (id) fetchProduct();
  }, [id]);

  if (!product) return <div>Loading...</div>;

  return (
    <div>
      <h1>{product.name}</h1>
      <img src={product.image} alt={product.name} />
      <p>₹{product.wholesalePrice}/box</p>
      <p>{product.description}</p>
      <button>Add to Cart</button>
    </div>
  );
}
```

### 3. Error Handling

```javascript
import axios from 'axios';

// Handle API errors globally
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response) {
      // Backend returned error
      const { status, data } = error.response;
      
      if (status === 400) {
        console.error('Validation error:', data.message);
      } else if (status === 404) {
        console.error('Not found:', data.message);
      } else if (status === 500) {
        console.error('Server error:', data.message);
      }
    } else {
      // Network error
      console.error('Network error:', error.message);
    }
    return Promise.reject(error);
  }
);
```

### 4. Loading State Management

```javascript
import { useCallback } from 'react';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({});

  const fetchProducts = useCallback(async (page = 1, limit = 10) => {
    setLoading(true);
    setError(null);
    try {
      const response = await productAPI.getAll(page, limit);
      setProducts(response.data.data.products);
      setPagination(response.data.data.pagination);
    } catch (err) {
      setError(err.response?.data?.message || 'Error fetching products');
    } finally {
      setLoading(false);
    }
  }, []);

  return { products, loading, error, pagination, fetchProducts };
}
```

## API Response Format

All successful responses follow this structure:

```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    // Response data
  },
  "message": "Success message"
}
```

Error responses:

```json
{
  "success": false,
  "statusCode": 400,
  "message": "Error message",
  "errors": []
}
```

## Testing Integration

### Step 1: Verify Backend is Running

```bash
curl http://localhost:5000/api/health
```

Expected response:

```json
{
  "success": true,
  "message": "Server is running"
}
```

### Step 2: Test Product Fetch

```bash
curl http://localhost:5000/api/products
```

Should return list of products.

### Step 3: Test from Frontend

Add this to your frontend component for quick testing:

```javascript
useEffect(() => {
  fetch('http://localhost:5000/api/products')
    .then(res => res.json())
    .then(data => console.log('API Works:', data))
    .catch(err => console.error('API Error:', err));
}, []);
```

## CORS Configuration

If you see CORS errors:

1. **Backend**: Ensure `.env` has correct frontend URL:
   ```env
   CORS_ORIGIN=http://localhost:3001
   ```

2. **Restart backend**:
   ```bash
   npm run dev
   ```

## Future Authentication

When JWT authentication is implemented:

```javascript
// Store token after login
localStorage.setItem('token', response.data.token);

// Add to API requests
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

## Deployment Integration

### Frontend

Update API URL for production:

```javascript
// .env.production
VITE_API_URL=https://api.peace-aqua.com
```

### Backend

Update CORS for production frontend:

```env
CORS_ORIGIN=https://peace-aqua.com
```

## TypeScript Support

If using TypeScript, create types:

```typescript
interface Product {
  _id: string;
  name: string;
  size: string;
  packSize: number;
  mrp: number;
  wholesalePrice: number;
  stock: number;
  image: string;
  description: string;
  category: 'standard' | 'premium' | 'bulk';
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

interface ApiResponse<T> {
  success: boolean;
  statusCode: number;
  data: T;
  message: string;
}

interface PaginatedResponse<T> {
  products: T[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
}
```

## Debugging

Enable axios debug logging:

```javascript
if (process.env.NODE_ENV === 'development') {
  api.interceptors.request.use(config => {
    console.log('Request:', config);
    return config;
  });

  api.interceptors.response.use(
    response => {
      console.log('Response:', response);
      return response;
    },
    error => {
      console.error('Error:', error);
      return Promise.reject(error);
    }
  );
}
```

## Troubleshooting

### Issue: CORS error
**Solution**: Check `CORS_ORIGIN` in backend `.env` matches frontend URL

### Issue: 404 Not Found
**Solution**: Verify backend is running and product exists in database

### Issue: Network error
**Solution**: Check backend server is running on correct port

### Issue: Invalid JSON response
**Solution**: Verify backend is returning valid JSON (check error in console)

---

**Backend is ready for frontend integration!** ✅
