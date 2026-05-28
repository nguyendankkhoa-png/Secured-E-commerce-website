import { Request, Response, NextFunction } from 'express'
import { verifyToken } from '@utils/jwt'

declare global {
  namespace Express {
    interface Request {
      userId?: string
    }
  }
}

export const validateToken = (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'No token provided'
      })
    }

    const decoded = verifyToken(token) as any

    if (!decoded || !decoded.userId) {
      return res.status(401).json({
        success: false,
        message: 'Invalid token'
      })
    }

    req.userId = decoded.userId
    next()
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Token validation failed'
    })
  }
}

export const validateOptionalToken = (req: Request, res: Response, next: NextFunction) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (token) {
      const decoded = verifyToken(token) as any
      if (decoded && decoded.userId) {
        req.userId = decoded.userId
      }
    }

    next()
  } catch (error) {
    next() // Continue even if token is invalid
  }
}
