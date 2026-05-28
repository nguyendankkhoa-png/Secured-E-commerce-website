# Secured E-Commerce Website

A comprehensive OWASP-compliant e-commerce platform with advanced security features, MoMo payment integration, Google OAuth authentication, and Two-Factor Authentication (2FA).

## Features

### Security
- ✅ OWASP Top 10 compliance
- ✅ JWT-based authentication with refresh tokens
- ✅ Password hashing with bcrypt
- ✅ CSRF protection
- ✅ SQL injection prevention (parameterized queries)
- ✅ XSS protection
- ✅ Rate limiting
- ✅ HTTPS enforcement
- ✅ Secure headers (Helmet.js)
- ✅ Input validation and sanitization

### Authentication
- ✅ Google OAuth 2.0 login
- ✅ Email/Password registration and login
- ✅ Two-Factor Authentication (2FA)
  - Email-based OTP
  - Google Authenticator (TOTP)
- ✅ Session management
- ✅ Logout with token revocation

### Payment
- ✅ MoMo wallet integration
- ✅ Payment transaction history
- ✅ Order management
- ✅ Transaction verification

### Frontend
- Vue 3 with Composition API
- Vite for fast development
- TypeScript for type safety
- Sass for styling
- Pinia for state management
- Vue Router for navigation
- Axios for API calls

### Backend
- Express.js server
- TypeScript for type safety
- MongoDB for data persistence
- RESTful API architecture
- JWT authentication
- Input validation with Joi
- Error handling and logging

## Project Structure

```
├── frontend/                 # Vue 3 + Vite application
│   ├── src/
│   │   ├── components/      # Reusable Vue components
│   │   ├── views/           # Page components
│   │   ├── stores/          # Pinia store (state management)
│   │   ├── styles/          # Global Sass styles
│   │   ├── types/           # TypeScript type definitions
│   │   ├── utils/           # Utility functions
│   │   ├── api/             # API client services
│   │   ├── App.vue          # Root component
│   │   ├── main.ts          # Entry point
│   │   └── router.ts        # Vue Router configuration
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── index.html
│
├── backend/                  # Express.js API server
│   ├── src/
│   │   ├── routes/          # API route handlers
│   │   ├── controllers/      # Business logic
│   │   ├── models/          # Database models (Mongoose schemas)
│   │   ├── middleware/      # Custom middleware
│   │   ├── utils/           # Utility functions
│   │   ├── config/          # Configuration files
│   │   ├── server.ts        # Express app setup
│   │   └── index.ts         # Entry point
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
├── docs/                     # Documentation
│   ├── SECURITY.md          # Security guidelines
│   ├── API.md               # API documentation
│   ├── SETUP.md             # Setup instructions
│   └── 2FA.md               # 2FA configuration
│
└── README.md                 # This file
```

## Prerequisites

- Node.js v18+ and npm v9+
- MongoDB 5.0+
- Git

## Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd Secured-E-commerce-website
```

### 2. Install dependencies
```bash
npm install
```

### 3. Setup environment variables
```bash
cp .env.example .env
```

Edit `.env` with your configuration values (API keys, database URL, etc.)

### 4. Frontend setup
```bash
cd frontend
npm install
```

### 5. Backend setup
```bash
cd backend
npm install
```

### 6. Start MongoDB
```bash
# Windows
mongod --dbpath "C:\data\db"

# macOS/Linux
mongod --dbpath /data/db
```

## Running the Application

### Development Mode
```bash
# From root directory - runs frontend and backend concurrently
npm run dev

# Or run separately:
# Terminal 1 - Backend (http://localhost:3001)
cd backend && npm run dev

# Terminal 2 - Frontend (http://localhost:5173)
cd frontend && npm run dev
```

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Environment Setup

### Google OAuth Setup
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable OAuth 2.0 consent screen
4. Create OAuth 2.0 credentials (Web application)
5. Set authorized JavaScript origins: `http://localhost:5173`
6. Set authorized redirect URIs: `http://localhost:3001/api/auth/google/callback`
7. Copy Client ID and Client Secret to `.env`

### MoMo Payment Gateway Setup
1. Register at [MoMo Sandbox](https://test-payment.momo.vn/)
2. Get Partner Code, Access Key, and Secret Key
3. Add credentials to `.env`

### 2FA Configuration
- For email: Set up SMTP credentials in `.env`
- For Google Authenticator: Already integrated, users can scan QR code

## API Documentation

See [docs/API.md](docs/API.md) for complete API documentation.

### Key Endpoints

#### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/google` - Google OAuth login
- `POST /api/auth/refresh` - Refresh JWT token
- `POST /api/auth/logout` - User logout

#### 2FA
- `POST /api/auth/2fa/setup` - Setup 2FA
- `POST /api/auth/2fa/verify` - Verify 2FA code
- `POST /api/auth/2fa/email/send` - Send 2FA email
- `POST /api/auth/2fa/email/verify` - Verify email OTP

#### Products
- `GET /api/products` - List all products
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create product (admin only)

#### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add to cart
- `PUT /api/cart/:itemId` - Update cart item
- `DELETE /api/cart/:itemId` - Remove from cart

#### Orders
- `GET /api/orders` - Get user's orders
- `POST /api/orders` - Create order
- `GET /api/orders/:id` - Get order details

#### Payments
- `POST /api/payments/momo/create` - Create MoMo payment
- `POST /api/payments/momo/ipn` - MoMo IPN webhook
- `GET /api/payments/history` - Payment history

## Security Features

### OWASP Top 10 Mitigation

1. **Broken Access Control** - Role-based access control, JWT validation
2. **Cryptographic Failures** - HTTPS, bcrypt hashing, secure token storage
3. **Injection** - Parameterized queries, input validation
4. **Insecure Design** - Security by design, threat modeling
5. **Security Misconfiguration** - Security headers, environment variables
6. **Vulnerable/Outdated Components** - Regular dependency updates
7. **Authentication Failures** - 2FA, secure password reset
8. **Data Integrity Failures** - Request validation, CSRF protection
9. **Logging & Monitoring Failures** - Comprehensive logging
10. **SSRF** - Whitelist validation for external URLs

### Additional Security Measures
- Rate limiting on sensitive endpoints
- Password requirements (min 8 chars, uppercase, numbers, special chars)
- Secure password reset flow
- Account lockout after failed attempts
- Session timeout
- Secure cookie settings (HttpOnly, Secure, SameSite)

## Documentation

- [Security Guidelines](docs/SECURITY.md)
- [API Documentation](docs/API.md)
- [Setup Instructions](docs/SETUP.md)
- [2FA Configuration](docs/2FA.md)

## Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

## License

MIT License - See LICENSE file for details

## Support

For issues and questions, please create an issue in the repository.
