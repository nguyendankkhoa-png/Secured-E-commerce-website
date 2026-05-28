import express, { Express, Request, Response, NextFunction } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import 'dotenv/config'

// Import routes
import authRoutes from '@routes/auth'
import productRoutes from '@routes/products'
import cartRoutes from '@routes/cart'
import orderRoutes from '@routes/orders'
import paymentRoutes from '@routes/payments'

// Import middleware
import { errorHandler } from '@middleware/errorHandler'
import { securityHeaders } from '@middleware/security'
import { validateToken } from '@middleware/auth'

export const createApp = (): Express => {
  const app = express()

  // Trust proxy
  app.set('trust proxy', 1)

  // Security Middleware
  app.use(helmet()) // Secure HTTP headers
  app.use(securityHeaders) // Custom security headers

  // CORS Configuration
  app.use(cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
  }))

  // Body Parser Middleware
  app.use(express.json({ limit: '10kb' })) // Limit payload size
  app.use(express.urlencoded({ limit: '10kb', extended: true }))

  // Rate Limiting (OWASP Requirement)
  const limiter = rateLimit({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'),
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100'),
    message: 'Too many requests from this IP, please try again later.',
    standardHeaders: true,
    legacyHeaders: false,
  })

  // Apply rate limiting to API routes
  app.use('/api/', limiter)

  // Auth routes (no token required)
  app.use('/api/auth', authRoutes)

  // Public routes
  app.use('/api/products', productRoutes)

  // Protected routes (require authentication)
  app.use('/api/cart', validateToken, cartRoutes)
  app.use('/api/orders', validateToken, orderRoutes)
  app.use('/api/payments', validateToken, paymentRoutes)

  // Health check endpoint
  app.get('/health', (req: Request, res: Response) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() })
  })

  // 404 Handler
  app.use((req: Request, res: Response) => {
    res.status(404).json({
      success: false,
      message: 'Route not found'
    })
  })

  // Error Handler (must be last)
  app.use(errorHandler)

  return app
}
