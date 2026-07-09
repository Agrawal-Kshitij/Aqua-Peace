# API Testing Guide

This document provides examples for testing the Peace Aqua backend API.

## Base URL

```
http://localhost:5000
```

## Testing with cURL

### 1. Health Check

```bash
curl -X GET http://localhost:5000/api/health
```

### 2. Get All Products

```bash
curl -X GET "http://localhost:5000/api/products"
```

With pagination and filters:

```bash
curl -X GET "http://localhost:5000/api/products?page=1&limit=10&category=standard&size=500ml"
```

### 3. Create Product

```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Pure Water 500ml",
    "size": "500ml",
    "packSize": 24,
    "mrp": 20,
    "wholesalePrice": 299,
    "stock": 1000,
    "image": "https://example.com/water-500ml.jpg",
    "description": "Premium packaged water, 500ml bottle, pack of 24 bottles",
    "category": "standard"
  }'
```

### 4. Get Single Product

Replace `PRODUCT_ID` with actual MongoDB ObjectId:

```bash
curl -X GET http://localhost:5000/api/products/PRODUCT_ID
```

### 5. Update Product

```bash
curl -X PUT http://localhost:5000/api/products/PRODUCT_ID \
  -H "Content-Type: application/json" \
  -d '{
    "stock": 500,
    "wholesalePrice": 349,
    "mrp": 22
  }'
```

### 6. Delete Product

```bash
curl -X DELETE http://localhost:5000/api/products/PRODUCT_ID
```

### 7. Get Products by Category

```bash
curl -X GET "http://localhost:5000/api/products/category/premium?limit=10"
```

## Testing with Postman

### Setup

1. Open Postman
2. Create new Collection: "Peace Aqua API"
3. Add Environment variable: `base_url` = `http://localhost:5000`

### Requests

#### Health Check
- **Method**: GET
- **URL**: `{{base_url}}/api/health`

#### Get All Products
- **Method**: GET
- **URL**: `{{base_url}}/api/products`
- **Params**:
  - page: 1
  - limit: 10
  - category: standard (optional)
  - size: 500ml (optional)

#### Create Product
- **Method**: POST
- **URL**: `{{base_url}}/api/products`
- **Headers**: 
  - Content-Type: application/json
- **Body** (JSON):
```json
{
  "name": "Pure Water 1L",
  "size": "1L",
  "packSize": 12,
  "mrp": 30,
  "wholesalePrice": 399,
  "stock": 500,
  "image": "https://example.com/water-1l.jpg",
  "description": "Premium 1 liter packaged water",
  "category": "standard"
}
```

#### Get Product by ID
- **Method**: GET
- **URL**: `{{base_url}}/api/products/{{product_id}}`

#### Update Product
- **Method**: PUT
- **URL**: `{{base_url}}/api/products/{{product_id}}`
- **Headers**: 
  - Content-Type: application/json
- **Body** (JSON):
```json
{
  "stock": 250,
  "wholesalePrice": 359
}
```

#### Delete Product
- **Method**: DELETE
- **URL**: `{{base_url}}/api/products/{{product_id}}`

#### Get Products by Category
- **Method**: GET
- **URL**: `{{base_url}}/api/products/category/premium`
- **Params**:
  - limit: 10

## Expected Responses

### Success Response (200)

```json
{
  "success": true,
  "statusCode": 200,
  "data": {
    "products": [
      {
        "_id": "65f1a2b3c4d5e6f7g8h9i0j1",
        "name": "Pure Water 500ml",
        "size": "500ml",
        "packSize": 24,
        "mrp": 20,
        "wholesalePrice": 299,
        "stock": 1000,
        "image": "https://example.com/water-500ml.jpg",
        "description": "Premium packaged water, 500ml bottle, pack of 24 bottles",
        "category": "standard",
        "isActive": true,
        "createdAt": "2024-01-15T10:30:00.000Z",
        "updatedAt": "2024-01-15T10:30:00.000Z"
      }
    ],
    "pagination": {
      "total": 50,
      "page": 1,
      "limit": 10,
      "pages": 5
    }
  },
  "message": "Products retrieved successfully"
}
```

### Created Response (201)

```json
{
  "success": true,
  "statusCode": 201,
  "data": {
    "_id": "65f1a2b3c4d5e6f7g8h9i0j1",
    "name": "Pure Water 500ml",
    "size": "500ml",
    "packSize": 24,
    "mrp": 20,
    "wholesalePrice": 299,
    "stock": 1000,
    "image": "https://example.com/water-500ml.jpg",
    "description": "Premium packaged water",
    "category": "standard",
    "isActive": true,
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  },
  "message": "Product created successfully"
}
```

### Error Response (400)

```json
{
  "success": false,
  "statusCode": 400,
  "message": "name is required",
  "errors": []
}
```

### Validation Error Response (400)

```json
{
  "success": false,
  "statusCode": 400,
  "message": "Size must be one of: 250ml, 500ml, 750ml, 1L, 1.5L, 2L",
  "errors": []
}
```

### Not Found Response (404)

```json
{
  "success": false,
  "statusCode": 404,
  "message": "Product not found",
  "errors": []
}
```

## Sample Product Data

Use these for testing:

```json
{
  "name": "Pure Water 250ml",
  "size": "250ml",
  "packSize": 48,
  "mrp": 10,
  "wholesalePrice": 199,
  "stock": 2000,
  "image": "https://example.com/water-250ml.jpg",
  "description": "Pure drinking water 250ml bottles",
  "category": "standard"
}
```

```json
{
  "name": "Premium Water 1.5L",
  "size": "1.5L",
  "packSize": 8,
  "mrp": 50,
  "wholesalePrice": 399,
  "stock": 300,
  "image": "https://example.com/premium-water-1.5l.jpg",
  "description": "Premium purified water with minerals added",
  "category": "premium"
}
```

```json
{
  "name": "Bulk Water 2L",
  "size": "2L",
  "packSize": 6,
  "mrp": 60,
  "wholesalePrice": 349,
  "stock": 500,
  "image": "https://example.com/bulk-water-2l.jpg",
  "description": "Bulk packaged water for offices and events",
  "category": "bulk"
}
```

## Notes

- Replace `PRODUCT_ID` and `{{product_id}}` with actual MongoDB ObjectIds
- All dates are in ISO 8601 format
- Prices are in Indian Rupees (₹)
- Stock quantity is in number of boxes
- Images should be valid URLs
- Soft delete: Products are not permanently deleted, just marked as inactive

## Debugging Tips

1. **Check status codes**: 2xx (success), 4xx (client error), 5xx (server error)
2. **Verify JSON format**: Use JSONFormatter.org
3. **Check MongoDB connection**: Ensure MongoDB is running
4. **Review error messages**: Validation errors provide specific field information
5. **Test with minimal data**: Start with required fields only
6. **Use environment variables**: Store base_url for easy switching between environments

## Common Issues

### 400 Bad Request
- Check JSON format is valid
- Verify all required fields are present
- Ensure field values match expected types

### 404 Not Found
- Verify product ID exists in database
- Check ID format (should be valid MongoDB ObjectId)

### 500 Internal Server Error
- Check backend console for error messages
- Verify MongoDB connection
- Check environment variables

---

Happy testing! 🧪
