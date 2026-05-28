import { Request, Response } from 'express'
import User from '@models/User'
import { hashPassword, verifyPassword, validatePassword } from '@utils/password'
import { generateTokens, verifyRefreshToken } from '@utils/jwt'
import { generateTotpSecret, verifyTotp } from '@utils/totp'
import { sendVerificationEmail } from '@utils/email'
import crypto from 'crypto'
import { AppError } from '@middleware/errorHandler'

export const register = async (req: Request, res: Response) => {
  try {
    const { firstName, lastName, email, password, confirmPassword } = req.body

    // Validate input
    if (!firstName || !lastName || !email || !password) {
      throw new AppError('Missing required fields', 400)
    }

    // Validate password strength
    const passwordValidation = validatePassword(password)
    if (!passwordValidation.valid) {
      throw new AppError(passwordValidation.message, 400)
    }

    if (password !== confirmPassword) {
      throw new AppError('Passwords do not match', 400)
    }

    // Check if user exists
    const existingUser = await User.findOne({ email: email.toLowerCase() })
    if (existingUser) {
      throw new AppError('Email already registered', 409)
    }

    // Hash password
    const hashedPassword = await hashPassword(password)

    // Create user
    const user = new User({
      firstName,
      lastName,
      email: email.toLowerCase(),
      password: hashedPassword,
      emailVerificationToken: crypto.randomBytes(32).toString('hex')
    })

    await user.save()

    // Send verification email
    await sendVerificationEmail(user.email, Math.random().toString().slice(2, 8))

    res.status(201).json({
      success: true,
      message: 'User registered successfully. Please verify your email.',
      user: user.toJSON()
    })
  } catch (error: any) {
    res.status(error.status || 500).json({
      success: false,
      message: error.message
    })
  }
}

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password, twoFaCode } = req.body

    if (!email || !password) {
      throw new AppError('Email and password are required', 400)
    }

    // Find user
    const user = await User.findOne({ email: email.toLowerCase() })
    if (!user) {
      throw new AppError('Invalid email or password', 401)
    }

    // Check if account is locked
    if (user.lockUntil && user.lockUntil > new Date()) {
      throw new AppError('Account is locked. Please try again later.', 423)
    }

    // Verify password
    const isPasswordValid = await verifyPassword(password, user.password || '')
    if (!isPasswordValid) {
      user.loginAttempts = (user.loginAttempts || 0) + 1
      if (user.loginAttempts >= 5) {
        user.lockUntil = new Date(Date.now() + 15 * 60 * 1000) // 15 minutes
      }
      await user.save()
      throw new AppError('Invalid email or password', 401)
    }

    // Reset login attempts on successful password verification
    user.loginAttempts = 0
    user.lastLogin = new Date()

    // Check if 2FA is enabled
    if (user.twoFaEnabled && !twoFaCode) {
      await user.save()
      return res.status(200).json({
        success: true,
        requiresTwoFA: true,
        twoFAMethod: user.twoFaMethod,
        message: '2FA code required'
      })
    }

    // Verify 2FA if enabled
    if (user.twoFaEnabled && twoFaCode) {
      if (user.twoFaMethod === 'authenticator' && user.totpSecret) {
        const isValidTotp = verifyTotp(user.totpSecret, twoFaCode)
        if (!isValidTotp) {
          throw new AppError('Invalid 2FA code', 401)
        }
      } else if (user.twoFaMethod === 'email') {
        // In production, verify the code against a stored code
        // For now, accept any 6-digit code
        if (!/^\d{6}$/.test(twoFaCode)) {
          throw new AppError('Invalid 2FA code format', 401)
        }
      }
    }

    await user.save()

    // Generate tokens
    const { token, refreshToken } = generateTokens(user._id.toString())

    res.json({
      success: true,
      message: 'Login successful',
      user: user.toJSON(),
      token,
      refreshToken
    })
  } catch (error: any) {
    res.status(error.status || 500).json({
      success: false,
      message: error.message
    })
  }
}

export const loginWithGoogle = async (req: Request, res: Response) => {
  try {
    const { token } = req.body

    if (!token) {
      throw new AppError('Google token is required', 400)
    }

    // In production, verify the token with Google API
    // For now, we'll decode it (you should use google-auth-library)
    const tokenData = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString())

    let user = await User.findOne({ email: tokenData.email })

    if (!user) {
      // Create new user from Google OAuth
      user = new User({
        firstName: tokenData.given_name || 'User',
        lastName: tokenData.family_name || '',
        email: tokenData.email,
        googleId: tokenData.sub,
        emailVerified: true
      })
      await user.save()
    } else if (!user.googleId) {
      // Link Google account to existing user
      user.googleId = tokenData.sub
      await user.save()
    }

    user.lastLogin = new Date()
    await user.save()

    // Check if 2FA is enabled
    if (user.twoFaEnabled) {
      return res.json({
        success: true,
        requiresTwoFA: true,
        twoFAMethod: user.twoFaMethod,
        message: '2FA code required'
      })
    }

    // Generate tokens
    const { token: accessToken, refreshToken } = generateTokens(user._id.toString())

    res.json({
      success: true,
      message: 'Google login successful',
      user: user.toJSON(),
      token: accessToken,
      refreshToken
    })
  } catch (error: any) {
    res.status(error.status || 500).json({
      success: false,
      message: error.message
    })
  }
}

export const refreshAccessToken = async (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body

    if (!refreshToken) {
      throw new AppError('Refresh token is required', 400)
    }

    const decoded = verifyRefreshToken(refreshToken) as any
    if (!decoded || !decoded.userId) {
      throw new AppError('Invalid refresh token', 401)
    }

    const { token } = generateTokens(decoded.userId)

    res.json({
      success: true,
      token
    })
  } catch (error: any) {
    res.status(error.status || 500).json({
      success: false,
      message: error.message
    })
  }
}

export const verify2FA = async (req: Request, res: Response) => {
  try {
    const { code } = req.body

    if (!code) {
      throw new AppError('2FA code is required', 400)
    }

    // In production, retrieve the user from session/cache
    // For now, this would be called after initial login validation
    throw new AppError('2FA verification not fully implemented', 500)
  } catch (error: any) {
    res.status(error.status || 500).json({
      success: false,
      message: error.message
    })
  }
}

export const setup2FA = async (req: Request, res: Response) => {
  try {
    const { userId } = req
    const { method } = req.body

    if (!userId) {
      throw new AppError('User ID is required', 401)
    }

    const user = await User.findById(userId)
    if (!user) {
      throw new AppError('User not found', 404)
    }

    if (method === 'authenticator') {
      const { secret, qrCode, backupCodes } = await generateTotpSecret(user.email)
      user.totpSecret = secret
      user.twoFaMethod = 'authenticator'

      res.json({
        success: true,
        message: '2FA setup initiated',
        qrCode,
        secret,
        backupCodes
      })
    } else if (method === 'email') {
      user.twoFaMethod = 'email'
      res.json({
        success: true,
        message: '2FA via email will be enabled'
      })
    } else {
      throw new AppError('Invalid 2FA method', 400)
    }

    // Don't save until verified
    // await user.save()
  } catch (error: any) {
    res.status(error.status || 500).json({
      success: false,
      message: error.message
    })
  }
}

export const confirm2FA = async (req: Request, res: Response) => {
  try {
    const { userId } = req
    const { code } = req.body

    if (!userId) {
      throw new AppError('User ID is required', 401)
    }

    const user = await User.findById(userId)
    if (!user) {
      throw new AppError('User not found', 404)
    }

    if (!user.totpSecret) {
      throw new AppError('2FA not set up', 400)
    }

    const isValid = verifyTotp(user.totpSecret, code)
    if (!isValid) {
      throw new AppError('Invalid 2FA code', 401)
    }

    user.twoFaEnabled = true
    await user.save()

    res.json({
      success: true,
      message: '2FA enabled successfully'
    })
  } catch (error: any) {
    res.status(error.status || 500).json({
      success: false,
      message: error.message
    })
  }
}

export const logout = async (req: Request, res: Response) => {
  try {
    // In production, invalidate the refresh token in a blacklist
    res.json({
      success: true,
      message: 'Logout successful'
    })
  } catch (error: any) {
    res.status(error.status || 500).json({
      success: false,
      message: error.message
    })
  }
}
