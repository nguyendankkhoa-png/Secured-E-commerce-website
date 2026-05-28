import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
})

export const sendEmail = async (to: string, subject: string, html: string) => {
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM || 'SecureShop <noreply@secureshop.com>',
      to,
      subject,
      html
    })

    console.log('Email sent:', info.messageId)
    return true
  } catch (error) {
    console.error('Email error:', error)
    return false
  }
}

export const sendVerificationEmail = async (email: string, code: string) => {
  const html = `
    <h2>SecureShop - Email Verification</h2>
    <p>Your 2FA verification code is:</p>
    <h1 style="color: #667eea; font-size: 2em; letter-spacing: 0.1em;">${code}</h1>
    <p>This code will expire in 10 minutes.</p>
    <p>If you didn't request this, please ignore this email.</p>
  `

  return sendEmail(email, 'SecureShop - 2FA Verification Code', html)
}

export const sendPasswordResetEmail = async (email: string, resetLink: string) => {
  const html = `
    <h2>SecureShop - Password Reset</h2>
    <p>Click the link below to reset your password:</p>
    <a href="${resetLink}" style="background: #667eea; color: white; padding: 10px 20px; border-radius: 5px; text-decoration: none;">Reset Password</a>
    <p>This link will expire in 1 hour.</p>
    <p>If you didn't request this, please ignore this email.</p>
  `

  return sendEmail(email, 'SecureShop - Password Reset', html)
}
