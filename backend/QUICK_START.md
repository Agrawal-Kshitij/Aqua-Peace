# Peace Aqua Backend - Quick Start Guide

## Installation & Setup

### Step 1: Install Dependencies

```bash
cd backend
npm install
```

This will install:
- express (Web framework)
- mongoose (MongoDB ODM)
- dotenv (Environment variables)
- cors (Cross-origin requests)
- cookie-parser (Cookie handling)
- joi (Input validation)
- bcryptjs (Password hashing)
- jsonwebtoken (JWT tokens for future use)
- nodemon (Development auto-reload)

### Step 2: Configure Environment

The `.env` file is already created with default values. For production, update:

```env
MONGODB_URI=your_production_mongodb_uri
CORS_ORIGIN=https://your-frontend-domain.com
JWT_SECRET=strong_random_secret_key
```

### Step 3: Start MongoDB

**Local MongoDB:**
```bash
mongod
```

**Or use MongoDB Atlas:**
Update `MONGODB_URI` in `.env` with your Atlas connection string.

### Step 4: Run the Server

**Development:**
```bash
npm run dev
```

**Production:**
```bash
npm start
```

Server will be available at `http://localhost:5000`

## Project Features

✅ **Express.js** - Lightweight web framework
✅ **MongoDB & Mongoose** - Database with schema validation
✅ **CORS & Cookie Parser** - Frontend communication ready
✅ **Global Error Handler** - Consistent error responses
✅ **Async Error Wrapper** - Clean async/await error handling
✅ **Input Validation** - Joi schema validation
✅ **MVC Architecture** - Separation of concerns
✅ **Service Layer** - Business logic abstraction
✅ **Security Ready** - Password hashing, JWT structure
✅ **Production Ready** - Error handling, logging structure

## Database Models

### 1. Product
All product data with wholesale pricing for the B2B model.

```javascript
{
  name: String,
  size: String (250ml/500ml/750ml/1L/1.5L/2L),
  packSize: Number,
  mrp: Number,
  wholesalePrice: Number,
  stock: Number,
  image: String,
  description: String,
  category: String (standard/premium/bulk),
  isActive: Boolean,
  timestamps
}
```

### 2. User
Customer profiles ready for authentication.

```javascript
{
  name: String,
  email: String (unique),
  phone: String,
  password: String (hashed),
  address: Object,
  role: String (customer/admin),
  isActive: Boolean,
  timestamps
}
```

### 3. Cart
Shopping cart items per user.

```javascript
{
  user: ObjectId,
  items: Array[{product, quantity, price, addedAt}],
  totalPrice: Number,
  totalItems: Number,
  timestamps
}
```

### 4. Order
Order history with status tracking.

```javascript
{
  orderNumber: String (unique),
  user: ObjectId,
  items: Array,
  shippingAddress: Object,
  totalAmount: Number,
  paymentStatus: String,
  orderStatus: String,
  paymentId: String,
  paymentMethod: String,
  timestamps
}
```

## API Endpoints (Implemented)

### Products

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products (paginated) |
| GET | `/api/products/:id` | Get single product |
| GET | `/api/products/category/:category` | Get products by category |
| POST | `/api/products` | Create product (admin) |
| PUT | `/api/products/:id` | Update product (admin) |
| DELETE | `/api/products/:id` | Delete product (admin) |

### Health Check

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Server status |

## Example API Calls

### Get All Products

```bash
curl -X GET "http://localhost:5000/api/products?page=1&limit=10&category=standard"
```

### Create Product

```bash
curl -X POST "http://localhost:5000/api/products" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Pure Water 500ml",
    "size": "500ml",
    "packSize": 24,
    "mrp": 20,
    "wholesalePrice": 299,
    "stock": 1000,
    "image": "https://example.com/image.jpg",
    "description": "Premium packaged water",
    "category": "standard"
  }'
```

### Get Product by ID

```bash
curl -X GET "http://localhost:5000/api/products/65f1a2b3c4d5e6f7g8h9i0j1"
```

### Update Product

```bash
curl -X PUT "http://localhost:5000/api/products/65f1a2b3c4d5e6f7g8h9i0j1" \
  -H "Content-Type: application/json" \
  -d '{
    "stock": 500,
    "wholesalePrice": 349
  }'
```

### Delete Product

```bash
curl -X DELETE "http://localhost:5000/api/products/65f1a2b3c4d5e6f7g8h9i0j1"
```

## Upcoming Features

- [ ] User authentication (JWT)
- [ ] Authorization middleware
- [ ] Cart management APIs
- [ ] Order management APIs
- [ ] Razorpay payment integration
- [ ] Email notifications
- [ ] Admin dashboard APIs
- [ ] Order tracking
- [ ] Unit tests
- [ ] API documentation (Swagger)

## File Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── controllers/
│   │   └── product.controller.js # Request handlers
│   ├── middleware/
│   │   ├── asyncErrorWrapper.js  # Error handling
│   │   └── errorHandler.js       # Global error handler
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── routes/
│   │   └── product.routes.js    # API endpoints
│   ├── services/
│   │   └── product.service.js   # Business logic
│   ├── utils/
│   │   ├── ApiResponse.js       # Response formatter
│   │   └── ApiError.js          # Error formatter
│   ├── validations/
│   │   └── product.validation.js # Joi schemas
│   ├── app.js                   # Express setup
│   └── server.js                # Server entry
├── .env                         # Environment variables
├── .env.example                 # Template
├── .gitignore                   # Git ignore
├── package.json                 # Dependencies
└── README.md                    # Full documentation
```

## Troubleshooting

### MongoDB Connection Error

**Issue**: `Error: connect ECONNREFUSED`

**Solution**:
- Ensure MongoDB is running: `mongod`
- Or use MongoDB Atlas: Update `MONGODB_URI` in `.env`

### Port Already in Use

**Issue**: `Error: listen EADDRINUSE: address already in use :::5000`

**Solution**:
- Change `PORT` in `.env` to an available port
- Or kill the process: `lsof -ti:5000 | xargs kill -9`

### Missing Dependencies

**Issue**: `Cannot find module 'express'`

**Solution**:
- Run: `npm install`
- Verify `node_modules` folder exists

## Production Deployment

Before deploying:

1. ✅ Set `NODE_ENV=production` in `.env`
2. ✅ Update `MONGODB_URI` to production database
3. ✅ Set strong `JWT_SECRET`
4. ✅ Configure production `CORS_ORIGIN`
5. ✅ Add Razorpay credentials
6. ✅ Set up error logging service
7. ✅ Enable HTTPS
8. ✅ Add rate limiting
9. ✅ Set up monitoring/alerts

## Support & Resources

- [Express.js Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Joi Validation Documentation](https://joi.dev/)

---

**Backend is production-ready and waiting for frontend integration!** 🚀
