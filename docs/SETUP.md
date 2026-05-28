# Setup Instructions

## Prerequisites

- Node.js v18 or higher
- npm v9 or higher  
- MongoDB 5.0 or higher
- Git

## Installation Steps

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/Secured-E-commerce-website.git
cd Secured-E-commerce-website
```

### 2. Install Dependencies

```bash
# Install root dependencies
npm install

# Install frontend dependencies
cd frontend && npm install && cd ..

# Install backend dependencies
cd backend && npm install && cd ..
```

### 3. MongoDB Setup

#### Option A: Local MongoDB

```bash
# Windows
mongod --dbpath "C:\data\db"

# macOS/Linux
mongod --dbpath /data/db
```

#### Option B: MongoDB Atlas (Cloud)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new cluster
4. Get connection string
5. Use as DATABASE_URL in .env

### 4. Environment Variables

#### Backend Setup

```bash
cd backend
cp .env.example .env
```

Edit `.env` with your values:

```env
# Server
NODE_ENV=development
PORT=3001
DATABASE_URL=mongodb://localhost:27017/ecommerce

# JWT Secrets (use strong, random strings)
JWT_SECRET=your_very_secret_key_min_32_characters_long_random_string
JWT_EXPIRE=24h
REFRESH_TOKEN_SECRET=your_refresh_token_secret_min_32_characters
REFRESH_TOKEN_EXPIRE=7d

# Google OAuth (see setup below)
GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:3001/api/auth/google/callback

# Email (Gmail setup below)
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
EMAIL_FROM=SecureShop <noreply@secureshop.com>

# MoMo Payment (see setup below)
MOMO_PARTNER_CODE=MOMO_PARTNER_CODE
MOMO_ACCESS_KEY=MOMO_ACCESS_KEY
MOMO_SECRET_KEY=MOMO_SECRET_KEY
MOMO_ENDPOINT=https://test-payment.momo.vn/v2/gateway

# CORS
CORS_ORIGIN=http://localhost:5173

# Security
BCRYPT_ROUNDS=10
SESSION_SECRET=your_session_secret_change_in_production
```

#### Frontend Setup

```bash
cd frontend
# No .env needed for development, but you can create one:
cat > .env.local << EOF
VITE_API_BASE_URL=http://localhost:3001/api
VITE_GOOGLE_CLIENT_ID=your_google_client_id
EOF
```

### 5. Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project (or select existing)
3. Go to "APIs & Services" → "OAuth consent screen"
4. Choose "External" user type
5. Fill in the app information
6. Add scopes: `email`, `profile`, `openid`
7. Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client ID"
8. Choose "Web application"
9. Add authorized JavaScript origins:
   - `http://localhost:5173`
   - `http://localhost:3001`
10. Add authorized redirect URIs:
    - `http://localhost:3001/api/auth/google/callback`
    - `http://localhost:5173/login`
11. Copy Client ID and Secret to `.env`

### 6. MoMo Payment Setup

#### Sandbox Testing

1. Go to [MoMo Sandbox](https://test-payment.momo.vn/)
2. Register for a sandbox account
3. Create a merchant account
4. Get Partner Code, Access Key, and Secret Key
5. Add to `.env`:
   ```env
   MOMO_PARTNER_CODE=MOMO...
   MOMO_ACCESS_KEY=MOMO...
   MOMO_SECRET_KEY=...
   MOMO_ENDPOINT=https://test-payment.momo.vn/v2/gateway
   ```

#### Testing Payments

Test phone numbers:
- `0912345678` - Success
- `0987654321` - Failed

Use OTP: `123456`

### 7. Email Configuration (Gmail)

1. Go to [Gmail Security Settings](https://myaccount.google.com/security)
2. Enable 2-Step Verification
3. Create an "App password"
4. Select "Mail" and "Windows Computer" (or your device)
5. Google will generate a 16-character password
6. Add to `.env`:
   ```env
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASSWORD=xxxx xxxx xxxx xxxx
   ```

### 8. Start Development Servers

#### Option A: Run Both Servers Together

```bash
# From root directory
npm run dev
```

#### Option B: Run Separately

**Terminal 1 - Backend**:
```bash
cd backend
npm run dev
# Server runs on http://localhost:3001
```

**Terminal 2 - Frontend**:
```bash
cd frontend
npm run dev
# App runs on http://localhost:5173
```

### 9. Verify Installation

#### Backend Health Check
```bash
curl http://localhost:3001/health
```

Expected response:
```json
{
  "status": "OK",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

#### Frontend
Open http://localhost:5173 in your browser.

## Production Deployment

### Backend Deployment

1. **Build TypeScript**:
```bash
cd backend
npm run build
```

2. **Set Production Environment**:
```env
NODE_ENV=production
# Use strong, random secrets
JWT_SECRET=<strong_random_string_32+_chars>
REFRESH_TOKEN_SECRET=<strong_random_string_32+_chars>
SESSION_SECRET=<strong_random_string_32+_chars>
```

3. **Use a Process Manager**:
```bash
# Using PM2
npm install -g pm2
pm2 start dist/index.js --name "ecommerce-api"
pm2 save
pm2 startup
```

4. **Enable HTTPS**:
- Use a reverse proxy (nginx, Cloudflare)
- Use SSL certificate (Let's Encrypt)
- Update GOOGLE_CALLBACK_URL to https://

### Frontend Deployment

1. **Build**:
```bash
cd frontend
npm run build
```

2. **Deploy Build Folder**:
- Use Netlify, Vercel, GitHub Pages, or any static host
- Update `VITE_API_BASE_URL` to production API URL

3. **Serve with HTTPS**:
- Most hosting platforms provide automatic HTTPS

### Database Deployment

1. **Use MongoDB Atlas**:
   - Create a production cluster
   - Set up IP whitelist
   - Enable automatic backups
   - Use connection string in `DATABASE_URL`

2. **Enable Authentication**:
   - Create database user with strong password
   - Restrict permissions to necessary collections

## Troubleshooting

### MongoDB Connection Error
```bash
# Check MongoDB is running
# Windows: Open Services → MongoDB
# macOS: brew services list
# Linux: systemctl status mongod

# Or use MongoDB Atlas instead
```

### CORS Errors
- Ensure `CORS_ORIGIN` matches frontend URL
- Check frontend is on correct port (5173)
- Verify backend is running on 3001

### Google OAuth Not Working
- Verify Client ID and Secret in .env
- Check authorized origins in Google Console
- Ensure callback URL matches

### Email Not Sending
- Verify Gmail credentials
- Check "Less secure app access" is enabled (if not using app password)
- Verify EMAIL_USER and EMAIL_PASSWORD in .env

### Payment Testing
- Use MoMo test phone numbers
- Use test OTP: 123456
- Check MOMO endpoints in .env

## Commands Reference

```bash
# Frontend
npm run dev        # Development server
npm run build      # Build for production
npm run preview    # Preview production build
npm run type-check # Type checking

# Backend
npm run dev        # Development server with hot reload
npm run build      # Build TypeScript
npm run start      # Start production build
npm run type-check # Type checking
npm run lint       # Run linter

# Root
npm run dev        # Start both frontend and backend
npm run build      # Build both
```

## Next Steps

1. **Create sample products**:
```bash
curl -X POST http://localhost:3001/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Sample Product",
    "description": "A sample product",
    "price": 99.99,
    "category": "Electronics",
    "stock": 10
  }'
```

2. **Register a user account** at http://localhost:5173/register

3. **Explore the app** and test features

4. **Set up 2FA** in account settings

5. **Test payments** with MoMo sandbox

## Security Checklist

Before going live:
- [ ] Change all default secrets
- [ ] Enable HTTPS/TLS
- [ ] Set up monitoring
- [ ] Configure firewalls
- [ ] Enable database backups
- [ ] Set up logging
- [ ] Run security audit (`npm audit`)
- [ ] Test 2FA functionality
- [ ] Test payment flows
- [ ] Load test the application
- [ ] Review SECURITY.md

## Support

For issues or questions:
1. Check the README.md
2. Review SECURITY.md
3. Check API.md for endpoint details
4. Create an issue on GitHub
