import speakeasy from 'speakeasy'
import QRCode from 'qrcode'

const TOTP_ISSUER = process.env.TOTP_ISSUER || 'SecureShop'

export const generateTotpSecret = async (email: string) => {
  const secret = speakeasy.generateSecret({
    name: `${TOTP_ISSUER} (${email})`,
    issuer: TOTP_ISSUER,
    length: 32
  })

  const qrCode = await QRCode.toDataURL(secret.otpauth_url || '')

  return {
    secret: secret.base32,
    qrCode,
    backupCodes: generateBackupCodes()
  }
}

export const verifyTotp = (secret: string, token: string): boolean => {
  const window = parseInt(process.env.TOTP_WINDOW || '2')
  return speakeasy.totp.verify({
    secret,
    encoding: 'base32',
    token,
    window
  })
}

export const generateBackupCodes = (): string[] => {
  const codes = []
  for (let i = 0; i < 10; i++) {
    const code = Math.random().toString(36).substring(2, 10).toUpperCase()
    codes.push(code)
  }
  return codes
}

export const hashBackupCode = (code: string): string => {
  // Simple hash for backup codes (in production, use bcrypt)
  return Buffer.from(code).toString('base64')
}

export const verifyBackupCode = (code: string, hashedCode: string): boolean => {
  return hashBackupCode(code) === hashedCode
}
