# Quick Start Guide

Get up and running in 5 minutes!

## 1. Setup (2 minutes)

```bash
# Clone and install
git clone <repo-url>
cd Secured-E-commerce-website
npm install
cd frontend && npm install && cd ..
cd backend && npm install && cd ..

# Create .env files
cp backend/.env.example backend/.env
# Edit backend/.env with your API keys
```

## 2. Configure Environment (1 minute)

**backend/.env** essentials:
```env
NODE_ENV=development
PORT=3001
DATABASE_URL=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_super_secret_key_min_32_chars_random_string
REFRESH_TOKEN_SECRET=your_refresh_secret_min_32_chars
GOOGLE_CLIENT_ID=your_google_id
MOMO_PARTNER_CODE=your_momo_code
CORS_ORIGIN=http://localhost:5173
```

## 3. Start Database (1 minute)

```bash
# Terminal 1: Start MongoDB
mongod --dbpath "C:\data\db"  # Windows
# or
mongod --dbpath /data/db      # macOS/Linux
```

## 4. Start Servers (1 minute)

```bash
# Terminal 2: From root directory
npm run dev

# Or separately:
# Terminal 2: Backend
cd backend && npm run dev

# Terminal 3: Frontend  
cd frontend && npm run dev
```

## 5. Access Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001/api
- **Health Check**: http://localhost:3001/health

## Next Steps

1. **Register Account**: http://localhost:5173/register
2. **Setup 2FA**: Account Settings → 2FA
3. **Browse Products**: http://localhost:5173/products
4. **Make a Payment**: Add item to cart → checkout (uses MoMo sandbox)

## Key Features to Try

- ✅ **Register/Login** - Email or Google
- ✅ **2FA** - Email OTP or Google Authenticator
- ✅ **Browse Products** - Search and filter
- ✅ **Shopping Cart** - Add/remove items
- ✅ **Checkout** - Complete order
- ✅ **Payment** - MoMo wallet integration
- ✅ **Order History** - View past orders

## Common Issues

| Issue | Solution |
|-------|----------|
| MongoDB connection error | Start mongod service |
| Port already in use | Change PORT in .env |
| CORS error | Check CORS_ORIGIN in .env matches frontend URL |
| Google login not working | Verify Google credentials in .env |

## Documentation

- **Full Setup**: `docs/SETUP.md`
- **Security**: `docs/SECURITY.md`
- **API Reference**: `docs/API.md`
- **2FA Guide**: `docs/2FA.md`

## Commands

```bash
npm run dev          # Start both servers
npm run build        # Build for production
npm audit           # Check security vulnerabilities
```

---

**Happy coding! 🚀**
