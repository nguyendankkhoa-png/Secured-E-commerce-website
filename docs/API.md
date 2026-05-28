# API Documentation

## Base URL
```
http://localhost:3001/api
```

## Authentication
Most endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Response Format
All responses follow this format:
```json
{
  "success": true/false,
  "message": "Human-readable message",
  "data": {}
}
```

## Error Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request succeeded |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Authentication failed |
| 403 | Forbidden - Access denied |
| 404 | Not Found - Resource not found |
| 409 | Conflict - Resource already exists |
| 423 | Locked - Account temporarily locked |
| 500 | Internal Server Error |

---

## Authentication Endpoints

### Register User
```
POST /auth/register
```

**Request Body**:
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "SecureP@ss123",
  "confirmPassword": "SecureP@ss123"
}
```

**Response**:
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "user_id",
    "email": "john@example.com",
    "firstName": "John",
    "lastName": "Doe"
  }
}
```

**Password Requirements**:
- Minimum 8 characters
- At least one uppercase letter
- At least one number
- At least one special character (!@#$%^&*)

---

### Login
```
POST /auth/login
```

**Request Body**:
```json
{
  "email": "john@example.com",
  "password": "SecureP@ss123"
}
```

**Response**:
```json
{
  "success": true,
  "message": "Login successful",
  "user": { ... },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**If 2FA is enabled**:
```json
{
  "success": true,
  "requiresTwoFA": true,
  "twoFAMethod": "email|authenticator",
  "message": "2FA code required"
}
```

---

### Login with Google
```
POST /auth/google
```

**Request Body**:
```json
{
  "token": "google_id_token"
}
```

**Response**:
```json
{
  "success": true,
  "user": { ... },
  "token": "jwt_token",
  "refreshToken": "refresh_token"
}
```

---

### Refresh Token
```
POST /auth/refresh
```

**Request Body**:
```json
{
  "refreshToken": "refresh_token_value"
}
```

**Response**:
```json
{
  "success": true,
  "token": "new_jwt_token"
}
```

---

### Setup 2FA
```
POST /auth/2fa/setup
Authorization: Bearer <token>
```

**Request Body**:
```json
{
  "method": "authenticator|email"
}
```

**Response (Authenticator)**:
```json
{
  "success": true,
  "qrCode": "data:image/png;base64,...",
  "secret": "JBSWY3DPEBLW64TMMQ......",
  "backupCodes": ["ABC123", "DEF456", ...]
}
```

---

### Confirm 2FA
```
POST /auth/2fa/confirm
Authorization: Bearer <token>
```

**Request Body**:
```json
{
  "code": "123456"
}
```

**Response**:
```json
{
  "success": true,
  "message": "2FA enabled successfully"
}
```

---

### Logout
```
POST /auth/logout
Authorization: Bearer <token>
```

**Response**:
```json
{
  "success": true,
  "message": "Logout successful"
}
```

---

## Product Endpoints

### Get All Products
```
GET /products?search=<query>&category=<category>&limit=20&page=1
```

**Query Parameters**:
- `search` (optional): Search query
- `category` (optional): Product category filter
- `limit` (optional): Results per page (default: 20)
- `page` (optional): Page number (default: 1)

**Response**:
```json
{
  "success": true,
  "products": [
    {
      "id": "product_id",
      "name": "Product Name",
      "price": 99.99,
      "category": "Electronics",
      "image": "url",
      "stock": 10,
      "rating": 4.5
    }
  ],
  "pagination": {
    "total": 100,
    "pages": 5,
    "currentPage": 1
  }
}
```

---

### Get Product Details
```
GET /products/:id
```

**Response**:
```json
{
  "success": true,
  "product": {
    "id": "product_id",
    "name": "Product Name",
    "description": "...",
    "price": 99.99,
    "category": "Electronics",
    "image": "url",
    "stock": 10,
    "rating": 4.5,
    "reviews": []
  }
}
```

---

## Cart Endpoints

### Get Cart
```
GET /cart
Authorization: Bearer <token>
```

**Response**:
```json
{
  "success": true,
  "items": [
    {
      "id": "item_id",
      "productId": "product_id",
      "productName": "Product",
      "price": 99.99,
      "quantity": 2,
      "image": "url"
    }
  ],
  "total": 199.98
}
```

---

### Add to Cart
```
POST /cart
Authorization: Bearer <token>
```

**Request Body**:
```json
{
  "productId": "product_id",
  "quantity": 2
}
```

**Response**:
```json
{
  "success": true,
  "message": "Product added to cart",
  "items": [...]
}
```

---

### Update Cart Item
```
PUT /cart/:itemId
Authorization: Bearer <token>
```

**Request Body**:
```json
{
  "quantity": 3
}
```

---

### Remove from Cart
```
DELETE /cart/:itemId
Authorization: Bearer <token>
```

---

## Order Endpoints

### Get Orders
```
GET /orders?status=<status>&limit=10&page=1
Authorization: Bearer <token>
```

**Query Parameters**:
- `status` (optional): Filter by status (pending, processing, shipped, delivered, cancelled)
- `limit` (optional): Results per page
- `page` (optional): Page number

---

### Create Order
```
POST /orders
Authorization: Bearer <token>
```

**Request Body**:
```json
{
  "shippingAddress": {
    "address": "123 Main St",
    "city": "Ho Chi Minh City",
    "postalCode": "70000"
  },
  "paymentMethod": "momo"
}
```

---

### Get Order Details
```
GET /orders/:id
Authorization: Bearer <token>
```

---

### Cancel Order
```
POST /orders/:id/cancel
Authorization: Bearer <token>
```

---

## Payment Endpoints

### Create MoMo Payment
```
POST /payments/momo/create
Authorization: Bearer <token>
```

**Request Body**:
```json
{
  "orderId": "order_id",
  "amount": 199.99
}
```

**Response**:
```json
{
  "success": true,
  "paymentLink": "https://payment.momo.vn/...",
  "payment": { ... }
}
```

---

### Payment History
```
GET /payments/history?limit=10&page=1
Authorization: Bearer <token>
```

---

## Rate Limiting

All endpoints are rate-limited to prevent abuse:
- **Window**: 15 minutes
- **Limit**: 100 requests per IP

Response header when limit exceeded:
```
429 Too Many Requests
```

---

## Examples

### Complete Login Flow with 2FA

**Step 1: Initial Login**
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "SecureP@ss123"
  }'
```

Response:
```json
{
  "requiresTwoFA": true,
  "twoFAMethod": "email"
}
```

**Step 2: Submit 2FA Code**
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "SecureP@ss123",
    "twoFaCode": "123456"
  }'
```

Response:
```json
{
  "token": "jwt_token",
  "refreshToken": "refresh_token"
}
```

### Shopping Flow

**Step 1: Browse Products**
```bash
curl http://localhost:3001/api/products?category=electronics
```

**Step 2: Add to Cart**
```bash
curl -X POST http://localhost:3001/api/cart \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "productId": "product_id",
    "quantity": 1
  }'
```

**Step 3: Create Order**
```bash
curl -X POST http://localhost:3001/api/orders \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "shippingAddress": {
      "address": "123 Main St",
      "city": "HCMC",
      "postalCode": "70000"
    },
    "paymentMethod": "momo"
  }'
```

**Step 4: Create Payment**
```bash
curl -X POST http://localhost:3001/api/payments/momo/create \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "orderId": "order_id",
    "amount": 99.99
  }'
```
