# Peace Aqua Backend API

Production-ready backend for Peace Aqua - Premium Packaged Water E-commerce Platform.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Validation**: Joi
- **Security**: bcryptjs, jsonwebtoken (ready for future use)
- **CORS**: Enabled for frontend communication

## Project Structure

```
src/
├── config/          # Database configuration
├── controllers/     # Request handlers
├── middleware/      # Custom middleware (error handler, async wrapper)
├── models/          # Mongoose schemas (User, Product, Cart, Order)
├── routes/          # API routes
├── services/        # Business logic layer
├── utils/           # Utility classes (ApiResponse, ApiError)
├── validations/     # Input validation schemas
├── app.js          # Express app setup
└── server.js       # Server entry point
```

## Setup Instructions

### Prerequisites

- Node.js v14 or higher
- MongoDB (local or cloud)
- npm or yarn

### Installation

1. **Install dependencies**

```bash
npm install
```

2. **Create `.env` file**

Copy from `.env.example` and configure:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/peace-aqua
CORS_ORIGIN=http://localhost:3001
```

3. **Start MongoDB** (if using local)

```bash
mongod
```

4. **Run server**

```bash
# Development with auto-reload
npm run dev

# Production
npm start
```

Server will run on `http://localhost:5000`

## API Documentation

### Health Check

```
GET /api/health
```

Returns server status.

### Products API

#### Get All Products

```
GET /api/products
```

Query Parameters:
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)
- `category`: Filter by category (standard/premium/bulk)
- `size`: Filter by size (250ml/500ml/750ml/1L/1.5L/2L)
- `name`: Search by product name

Response:

```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "products": [
      {
        "_id": "...",
        "name": "Pure Water 500ml",
        "size": "500ml",
        "packSize": 24,
        "mrp": 20,
        "wholesalePrice": 299,
        "stock": 1000,
        "image": "...",
        "description": "...",
        "category": "standard",
        "isActive": true,
        "createdAt": "...",
        "updatedAt": "..."
      }
    ],
    "pagination": {
      "total": 100,
      "page": 1,
      "limit": 10,
      "pages": 10
    }
  },
  "message": "Products retrieved successfully"
}
```

#### Get Product by ID

```
GET /api/products/:id
```

Returns single product details.

#### Create Product (Admin)

```
POST /api/products
Content-Type: application/json

{
  "name": "Pure Water 500ml",
  "size": "500ml",
  "packSize": 24,
  "mrp": 20,
  "wholesalePrice": 299,
  "stock": 1000,
  "image": "https://example.com/image.jpg",
  "description": "Premium packaged water",
  "category": "standard"
}
```

**Required Fields**: name, size, packSize, mrp, wholesalePrice, stock, image

**Validation Rules**:
- name: max 100 characters
- size: 250ml | 500ml | 750ml | 1L | 1.5L | 2L
- packSize: positive number
- mrp: positive number
- wholesalePrice: positive number
- stock: non-negative number
- image: valid URL
- description: max 1000 characters
- category: standard | premium | bulk

#### Update Product (Admin)

```
PUT /api/products/:id
Content-Type: application/json

{
  "stock": 500,
  "mrp": 22
}
```

All fields are optional. Only provided fields are updated.

#### Delete Product (Admin)

```
DELETE /api/products/:id
```

Soft delete - marks product as inactive.

#### Get Products by Category

```
GET /api/products/category/:category
```

Query Parameters:
- `limit`: Items to return (default: 10)

Returns products filtered by category.

## Error Handling

All errors follow this format:

```json
{
  "success": false,
  "statusCode": 400,
  "message": "Error message",
  "errors": []
}
```

### Common Error Codes

- `400`: Bad Request - Validation error
- `404`: Not Found - Resource not found
- `500`: Internal Server Error

## Database Schema

### User Schema

- name (String, required)
- email (String, required, unique)
- phone (String, 10-digit)
- password (String, hashed)
- address (Object with street, city, state, postalCode, country)
- role (String: customer/admin, default: customer)
- isActive (Boolean, default: true)
- timestamps

### Product Schema

- name (String, required)
- size (String: 250ml/500ml/750ml/1L/1.5L/2L)
- packSize (Number, required)
- mrp (Number, required)
- wholesalePrice (Number, required)
- stock (Number, required)
- image (String, required)
- description (String)
- category (String: standard/premium/bulk)
- isActive (Boolean, default: true)
- timestamps

### Cart Schema

- user (ObjectId, ref: User)
- items (Array of cart items)
  - product (ObjectId)
  - quantity (Number)
  - price (Number)
  - addedAt (Date)
- totalPrice (Number)
- totalItems (Number)
- timestamps

### Order Schema

- orderNumber (String, unique)
- user (ObjectId, ref: User)
- items (Array of order items)
- shippingAddress (Object)
- totalAmount (Number)
- paymentStatus (String: pending/completed/failed/refunded)
- orderStatus (String: pending/confirmed/shipped/delivered/cancelled)
- paymentId (String)
- paymentMethod (String)
- notes (String)
- timestamps

## Future Enhancements

- JWT authentication middleware
- Admin authorization middleware
- Cart CRUD operations
- Order management
- Razorpay payment integration
- Order tracking
- User profile management
- Admin dashboard APIs
- Email notifications
- Unit & integration tests

## Development Notes

### Code Standards

- Use async/await for asynchronous operations
- Wrap all controller functions with `asyncErrorWrapper`
- Validate all inputs using Joi schemas
- Return consistent API responses using `ApiResponse` and `ApiError` classes
- Use MongoDB indexes for frequently queried fields
- Soft delete products (mark as inactive)

### Adding New Routes

1. Create model in `src/models/`
2. Create validation schema in `src/validations/`
3. Create service in `src/services/`
4. Create controller in `src/controllers/`
5. Create routes in `src/routes/`
6. Import and use in `src/app.js`

## Security Considerations

- Passwords are hashed with bcryptjs
- CORS configured to allow only frontend origin
- Input validation for all endpoints
- Error messages don't expose sensitive information
- Ready for JWT implementation

## License

ISC

## Author

Peace Aqua Team
