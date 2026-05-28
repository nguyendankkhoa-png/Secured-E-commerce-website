import { Request, Response, NextFunction } from 'express'

export const errorHandler = (error: any, req: Request, res: Response, next: NextFunction) => {
  console.error('Error:', error)

  const status = error.status || 500
  const message = error.message || 'Internal Server Error'

  // Security: Don't expose internal error details in production
  const isDev = process.env.NODE_ENV === 'development'

  res.status(status).json({
    success: false,
    message,
    ...(isDev && { error: error.stack })
  })
}

export class AppError extends Error {
  constructor(
    public message: string,
    public status: number = 500
  ) {
    super(message)
    this.name = 'AppError'
  }
}
