import { Router } from 'express'
import * as authController from '@controllers/authController'
import { validateRequest, validateLoginFields, validateRegisterFields } from '@middleware/validation'

const router = Router()

// Public routes
router.post('/register', validateRegisterFields, validateRequest, authController.register)
router.post('/login', validateLoginFields, validateRequest, authController.login)
router.post('/google', authController.loginWithGoogle)
router.post('/refresh', authController.refreshAccessToken)
router.post('/logout', authController.logout)

// Protected routes
router.post('/2fa/setup', authController.setup2FA)
router.post('/2fa/confirm', authController.confirm2FA)
router.post('/verify-2fa', authController.verify2FA)

export default router
