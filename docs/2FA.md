# Two-Factor Authentication (2FA) Setup Guide

## Overview

This e-commerce platform supports two types of 2FA:
1. **Email OTP** - Verification codes sent via email
2. **TOTP (Google Authenticator)** - Time-based codes from authenticator app

## Email-Based 2FA

### Setup for Users

1. Go to Account Settings
2. Click "Enable 2FA"
3. Select "Email Authentication"
4. Confirm your email address
5. 2FA is enabled on next login

### How It Works

When logging in:
1. User enters email and password
2. If credentials are valid, a 6-digit code is sent to email
3. User enters the code to complete login
4. Code expires after 10 minutes
5. Code is single-use

### Backend Implementation

```typescript
// Generate OTP
const otp = Math.random().toString().slice(2, 8); // 6 digits

// Send via email
await sendVerificationEmail(user.email, otp);

// Store temporary in session/cache (10 min expiry)
sessionStore.set(`2fa_${userId}`, otp, 600);
```

### Configuration

Email setup in `.env`:
```env
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
EMAIL_FROM=SecureShop <noreply@secureshop.com>
```

## TOTP-Based 2FA (Google Authenticator)

### Setup for Users

1. Go to Account Settings
2. Click "Enable 2FA"
3. Select "Authenticator App"
4. Scan QR code with authenticator app:
   - Google Authenticator
   - Microsoft Authenticator
   - Authy
   - LastPass Authenticator
   - FreeOTP

5. Verify with 6-digit code from app
6. Save backup codes in secure location
7. 2FA is now enabled

### Supported Authenticator Apps

| App | Platform | Download |
|-----|----------|----------|
| Google Authenticator | iOS/Android | [Link](https://play.google.com/store/apps/details?id=com.google.android.apps.authenticator2) |
| Microsoft Authenticator | iOS/Android | [Link](https://www.microsoft.com/en-us/security/mobile-authenticator-app) |
| Authy | iOS/Android/Desktop | [Link](https://authy.com) |
| FreeOTP | iOS/Android | [Link](https://freeotp.github.io/) |

### How It Works

**Setup Process**:
1. Server generates secret key (32 chars, base32 encoded)
2. QR code generated: `otpauth://totp/SecureShop:email@example.com?secret=...`
3. User scans QR code with authenticator app
4. User verifies by entering 6-digit code
5. Secret stored in database

**Login Process**:
1. User enters email and password
2. If valid, user enters 6-digit code from authenticator
3. Server verifies code using TOTP algorithm
4. TOTP window allows ±2 time steps (30 seconds each)
5. Code is time-based, regenerates every 30 seconds

### Backend Implementation

```typescript
import speakeasy from 'speakeasy'
import QRCode from 'qrcode'

// Generate TOTP secret
const secret = speakeasy.generateSecret({
  name: `SecureShop (${email})`,
  issuer: 'SecureShop',
  length: 32
});

// Generate QR code
const qrCode = await QRCode.toDataURL(secret.otpauth_url);

// Verify TOTP code
const verified = speakeasy.totp.verify({
  secret: user.totpSecret,
  encoding: 'base32',
  token: userProvidedCode,
  window: 2
});
```

### Backup Codes

Generated during TOTP setup:
- 10 one-time codes
- Used if authenticator device is lost
- Each code can only be used once
- Should be stored in secure location

```typescript
function generateBackupCodes() {
  const codes = [];
  for (let i = 0; i < 10; i++) {
    codes.push(Math.random().toString(36).substring(2, 10).toUpperCase());
  }
  return codes;
}
```

## Disable/Reset 2FA

### User Disabled It

1. Go to Account Settings
2. Click "Disable 2FA"
3. Enter password for confirmation
4. 2FA is disabled
5. User can set it up again anytime

### Lost Authenticator Device

If user loses device with authenticator:

1. **Option A - Use Backup Code**:
   - During login, select "Use backup code"
   - Enter one of 10 backup codes
   - Access account
   - Disable/reset 2FA

2. **Option B - Email Support**:
   - User contacts support with identity verification
   - Support disables 2FA
   - User sets up new 2FA

3. **Option C - Recovery Email**:
   - System sends recovery code to email
   - User enters code to reset 2FA

## API Endpoints

### Setup 2FA

```
POST /api/auth/2fa/setup
Authorization: Bearer <token>
Content-Type: application/json

{
  "method": "authenticator|email"
}
```

**Response (Authenticator)**:
```json
{
  "success": true,
  "qrCode": "data:image/png;base64,...",
  "secret": "JBSWY3DPEBLW64TMMQ...",
  "backupCodes": ["ABC12345", "DEF67890", ...]
}
```

### Confirm 2FA

```
POST /api/auth/2fa/confirm
Authorization: Bearer <token>
Content-Type: application/json

{
  "code": "123456"
}
```

### Login with 2FA

```
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePassword123",
  "twoFaCode": "123456"
}
```

## Frontend Component

```vue
<template>
  <div class="two-fa-setup">
    <div v-if="step === 'method-select'">
      <button @click="selectMethod('email')">Email OTP</button>
      <button @click="selectMethod('authenticator')">Authenticator App</button>
    </div>

    <div v-if="step === 'authenticator'">
      <img :src="qrCode" alt="QR Code" />
      <p>Scan with authenticator app</p>
      <input v-model="totpCode" placeholder="Enter 6-digit code" />
      <button @click="verifyTotp">Verify</button>
    </div>

    <div v-if="step === 'backup-codes'">
      <p>Save these backup codes in a secure location:</p>
      <code v-for="code in backupCodes" :key="code">{{ code }}</code>
      <button @click="confirmed = true">I have saved the codes</button>
    </div>
  </div>
</template>
```

## Security Best Practices

### For Users

1. **Authenticator App**:
   - Save backup codes immediately
   - Never share secret key or QR code
   - Use strong backup location (password manager)
   - Test code before disabling 2FA

2. **Email OTP**:
   - Keep email account secure
   - Use strong email password
   - Enable 2FA on email account
   - Check email regularly for codes

3. **General**:
   - Don't disable 2FA unless necessary
   - Update password regularly
   - Check account activity regularly
   - Use unique passwords with 2FA

### For Admins

1. **System**:
   - Store TOTP secrets encrypted in database
   - Don't log TOTP secrets
   - Use secure random number generation
   - Implement rate limiting on verification attempts

2. **Monitoring**:
   - Alert on 2FA setup changes
   - Alert on failed 2FA attempts
   - Monitor backup code usage
   - Check for brute force attacks

3. **Recovery**:
   - Have secure recovery process
   - Verify user identity
   - Log recovery actions
   - Update security policies

## Testing 2FA

### Manual Testing

**Email OTP**:
1. Enable 2FA (email method)
2. Logout
3. Login with email/password
4. Check email for code
5. Enter code to complete login

**TOTP**:
1. Enable 2FA (authenticator method)
2. Scan QR code with test app
3. Enter code from app
4. Verify setup complete
5. Logout and login
6. Enter code from app

### Automated Testing

```typescript
it('should enable email 2FA', async () => {
  const res = await setupTwoFA(userId, 'email');
  expect(res.success).toBe(true);
});

it('should verify TOTP code', async () => {
  const code = speakeasy.totp({ secret: totpSecret });
  const res = await verifyTwoFA(code);
  expect(res.success).toBe(true);
});

it('should reject invalid code', async () => {
  const res = await verifyTwoFA('000000');
  expect(res.success).toBe(false);
});
```

## Troubleshooting

### TOTP Code Not Working

1. **Clock Sync Issue**:
   - Sync device clock
   - TOTP has ±30 second tolerance

2. **Secret Not Stored**:
   - Verify secret saved correctly
   - Check database for secret

3. **Wrong App**:
   - Use official authenticator apps
   - Some third-party apps have issues

### Email Not Received

1. **Check Email Service**:
   - Verify credentials in .env
   - Check Gmail app password
   - Check spam folder

2. **SMTP Configuration**:
   - Test email sending separately
   - Check firewall rules
   - Enable less secure apps (if needed)

### Lost Backup Codes

1. **Can't Recover**:
   - Use email backup code recovery
   - Contact support
   - Verify identity

2. **Generate New Codes**:
   - Disable 2FA
   - Re-enable with new device
   - Save new backup codes

## References

- RFC 4226: HMAC-Based One-Time Password Algorithm (HOTP)
- RFC 6238: Time-Based One-Time Password Algorithm (TOTP)
- [Speakeasy npm package](https://www.npmjs.com/package/speakeasy)
- [Google Authenticator](https://support.google.com/accounts/answer/1066447)
- [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
