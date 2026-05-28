# Project Architecture & Technology Stack

## Technology Stack

### Frontend
- **Framework**: Vue 3 (Composition API)
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: Sass (SCSS)
- **State Management**: Pinia
- **Routing**: Vue Router
- **HTTP Client**: Axios
- **2FA**: speakeasy, qrcode.vue

### Backend
- **Runtime**: Node.js (v18+)
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcryptjs
- **2FA**: speakeasy, qrcode
- **Email**: nodemailer
- **Security**: helmet, express-validator, express-rate-limit
- **CORS**: cors package

### Infrastructure
- **Package Manager**: npm (workspaces)
- **Version Control**: Git
- **Database**: MongoDB 5.0+
- **Environment**: .env files
- **Deployment**: Node.js compatible hosting

## Project Structure

```
Secured-E-commerce-website/
├── frontend/                          # Vue 3 + Vite application
│   ├── src/
│   │   ├── components/               # Reusable Vue components
│   │   ├── views/                    # Page components (routes)
│   │   ├── stores/                   # Pinia stores (auth, cart, products)
│   │   ├── api/                      # API client services
│   │   ├── utils/                    # Utility functions
│   │   ├── types/                    # TypeScript interfaces
│   │   ├── styles/                   # Global SCSS
│   │   ├── App.vue                   # Root component
│   │   ├── main.ts                   # Entry point
│   │   └── router.ts                 # Vue Router config
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── index.html
│
├── backend/                           # Express.js API server
│   ├── src/
│   │   ├── config/                   # Configuration (database, app)
│   │   ├── controllers/              # Business logic
│   │   ├── routes/                   # API route handlers
│   │   ├── models/                   # MongoDB schemas (Mongoose)
│   │   ├── middleware/               # Auth, validation, error handling
│   │   ├── utils/                    # JWT, password, 2FA, email, MoMo
│   │   └── index.ts                  # Entry point
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
├── docs/
│   ├── SECURITY.md                   # OWASP compliance details
│   ├── API.md                        # REST API documentation
│   ├── SETUP.md                      # Installation guide
│   └── 2FA.md                        # 2FA configuration guide
│
├── package.json                      # Root workspace config
├── README.md                         # Project overview
├── QUICKSTART.md                     # 5-minute setup
└── .gitignore
```

## Key Features

### Authentication & Security
- ✅ Email/Password registration with validation
- ✅ Google OAuth 2.0 integration
- ✅ JWT tokens with refresh mechanism
- ✅ Two-Factor Authentication (2FA):
  - Email-based OTP codes
  - TOTP (Google Authenticator, Authy, etc.)
  - Backup codes for recovery
- ✅ Bcrypt password hashing (10 rounds)
- ✅ Account lockout (5 failed attempts → 15 min lockout)
- ✅ Secure password requirements

### E-Commerce Features
- ✅ Product catalog with search & filter
- ✅ Shopping cart management
- ✅ Order creation & tracking
- ✅ Order history
- ✅ MoMo wallet payment integration
- ✅ Payment history

### OWASP Security Standards
- ✅ **A01**: Broken Access Control → JWT validation + RBAC
- ✅ **A02**: Cryptographic Failures → HTTPS + bcrypt + JWT
- ✅ **A03**: Injection → Input validation + parameterized queries
- ✅ **A04**: Insecure Design → Secure by design + rate limiting
- ✅ **A05**: Security Misconfiguration → Helmet + secure headers
- ✅ **A06**: Vulnerable Components → Regular updates
- ✅ **A07**: Authentication Failures → 2FA + MFA
- ✅ **A08**: Data Integrity → Request validation + CSP
- ✅ **A09**: Logging & Monitoring → Comprehensive logging
- ✅ **A10**: SSRF → URL validation + whitelisting

### Frontend Features
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Type-safe with TypeScript
- ✅ Component-based architecture
- ✅ State management with Pinia
- ✅ Sass styling with variables & mixins
- ✅ Form validation
- ✅ Error handling
- ✅ Loading states

### Backend Features
- ✅ RESTful API design
- ✅ Input validation with express-validator
- ✅ Error handling middleware
- ✅ Security headers with Helmet
- ✅ CORS configuration
- ✅ Rate limiting
- ✅ Comprehensive logging
- ✅ Database indexing for performance

## API Architecture

### Request/Response Flow

```
Client (Frontend)
    ↓
Express Middleware Chain
    ├── helmet (security headers)
    ├── cors (cross-origin)
    ├── express.json (body parsing)
    ├── rate limiting
    └── custom middleware (auth, validation)
    ↓
Route Handler
    ├── Input validation
    ├── JWT verification (if protected)
    ├── Database query
    ├── Error handling
    └── Response formatting
    ↓
MongoDB Database
```

### Endpoint Categories

1. **Public Endpoints** (no auth required):
   - `POST /auth/register` - Register user
   - `POST /auth/login` - Login
   - `POST /auth/google` - Google OAuth
   - `GET /products` - List products
   - `GET /products/:id` - Product details

2. **Protected Endpoints** (JWT required):
   - `GET /cart` - User's cart
   - `POST /cart` - Add to cart
   - `GET /orders` - User's orders
   - `POST /orders` - Create order
   - `POST /payments/momo/create` - Create payment
   - `GET /payments/history` - Payment history

3. **Webhook Endpoints** (signature verification):
   - `POST /payments/momo/ipn` - MoMo IPN callback

## Security Architecture

### Authentication Flow

```
1. User Registration
   Email + Password → Validation → Hash → Store in DB

2. User Login
   Email + Password → Verify → Check 2FA → Generate JWT → Return Token

3. Protected Request
   Client JWT → Middleware Verify → Extract UserID → Continue

4. Token Refresh
   Old JWT + Refresh Token → Verify → New JWT → Return

5. 2FA Flow
   Email OTP:
     - Generate 6-digit code
     - Send via email
     - Verify on login
   TOTP:
     - Generate secret
     - QR code for app
     - Verify 6-digit code on login
```

### Data Security

- **In Transit**: HTTPS/TLS encryption
- **At Rest**: 
  - Password: bcrypt hashing
  - Tokens: JWT signature
  - Sensitive fields: Not logged/exposed
- **Validation**: Input sanitization + type checking
- **Database**: 
  - Parameterized queries
  - Field-level access control
  - Audit logging

## Performance Optimizations

### Frontend
- Code splitting with dynamic imports
- Lazy loading of routes
- Vendor chunk optimization
- Minification & compression
- Caching strategies

### Backend
- Database indexing on frequently queried fields
- Connection pooling
- Query optimization
- Caching with appropriate TTLs
- Compression middleware

### Database
- Indexes: email, googleId, userId, orderId, category
- TTL indexes for temporary data (OTPs, tokens)
- Document structure optimization

## Deployment Checklist

### Before Deployment
- [ ] All secrets in environment variables
- [ ] Database backups configured
- [ ] HTTPS certificate obtained
- [ ] Logging system set up
- [ ] Monitoring and alerting configured
- [ ] Rate limiting thresholds tested
- [ ] Security audit completed
- [ ] Load testing performed

### Post-Deployment
- [ ] Monitor error rates
- [ ] Check uptime
- [ ] Verify security headers
- [ ] Test all payment flows
- [ ] Monitor database performance
- [ ] Review logs regularly
- [ ] Update dependencies monthly
- [ ] Run security scans

## Development Workflow

### Frontend Development
1. Create/modify `.vue` file in `src/views/` or `src/components/`
2. Create corresponding Pinia store if needed in `src/stores/`
3. Update routing in `src/router.ts` if new page
4. Use `npm run dev` to test
5. Use `npm run build` to create production build

### Backend Development
1. Create/modify route in `src/routes/`
2. Create/modify controller in `src/controllers/`
3. Create/modify model in `src/models/` if needed
4. Update middleware if needed in `src/middleware/`
5. Use `npm run dev` with `tsx watch` for hot reload
6. Use `npm run type-check` to verify TypeScript
7. Use `npm run build` to create production build

### Testing
1. Manual testing with curl/Postman
2. Unit tests for utilities
3. Integration tests for API endpoints
4. E2E tests for user flows
5. Security testing (OWASP scanning)

## Monitoring & Maintenance

### Key Metrics
- API response times
- Error rates (4xx, 5xx)
- Database performance
- Payment success rate
- User registrations/logins
- 2FA adoption rate

### Regular Tasks
- Review logs (daily)
- Check monitoring dashboard (daily)
- Update dependencies (weekly)
- Security scans (weekly)
- Database backups (daily)
- Performance analysis (monthly)
- Security audit (quarterly)

## Future Enhancements

Potential features to add:
- Product reviews & ratings
- Wishlist functionality
- Admin dashboard
- Email notifications
- WebSocket for real-time updates
- Caching (Redis)
- Search optimization (Elasticsearch)
- Analytics integration
- A/B testing framework
- Mobile app (React Native)
