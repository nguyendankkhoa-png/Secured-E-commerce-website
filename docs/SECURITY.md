# OWASP Security Guidelines

This document outlines the security measures implemented in this e-commerce platform to comply with OWASP Top 10 standards.

## OWASP Top 10 Mitigation

### 1. Broken Access Control
**Risk**: Unauthorized users accessing protected resources.

**Mitigation**:
- JWT-based authentication on all protected routes
- Role-based access control (RBAC) middleware
- User ID validation on sensitive operations
- Secure token verification before granting access
- Admin-only endpoints protected with role checks

**Implementation**:
```typescript
// validateToken middleware checks JWT on all protected routes
router.get('/protected', validateToken, (req, res) => {
  const userId = req.userId; // Extracted from JWT
})
```

### 2. Cryptographic Failures
**Risk**: Exposure of sensitive data through weak encryption.

**Mitigation**:
- Passwords hashed with bcrypt (10 rounds)
- JWT tokens with HS256 signature algorithm
- HTTPS enforced in production
- Sensitive data excluded from API responses
- Refresh tokens stored separately

**Implementation**:
```typescript
// Password hashing
const hashedPassword = await bcrypt.hash(password, 10);

// JWT generation with secret
const token = jwt.sign({ userId }, JWT_SECRET, { expiresIn: '24h' });
```

### 3. Injection
**Risk**: Attackers injecting malicious code through input fields.

**Mitigation**:
- Input validation with express-validator
- Parameterized queries with MongoDB
- No string concatenation for database queries
- Sanitized email input (lowercase, trim)
- Type checking with TypeScript

**Implementation**:
```typescript
// Input validation
body('email').isEmail().normalizeEmail()

// Parameterized queries
User.findOne({ email: email.toLowerCase() })
```

### 4. Insecure Design
**Risk**: Missing security architecture and design flaws.

**Mitigation**:
- Secure by design principles
- Authentication required for sensitive operations
- Password strength requirements (8+ chars, uppercase, numbers, special chars)
- Account lockout after 5 failed attempts (15 minutes)
- Rate limiting on all API endpoints
- CORS configuration restricted to frontend origin

**Implementation**:
```typescript
// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use('/api/', limiter);

// Account lockout
if (loginAttempts >= 5) {
  user.lockUntil = new Date(Date.now() + 15 * 60 * 1000);
}
```

### 5. Security Misconfiguration
**Risk**: Exposing sensitive configuration or debug information.

**Mitigation**:
- Environment variables for all secrets
- Helmet.js for secure HTTP headers
- Custom security headers (CSP, HSTS, X-Frame-Options)
- No stack traces in production
- No debug information in API responses
- Proper CORS headers

**Implementation**:
```typescript
// Helmet.js for security headers
app.use(helmet());

// Custom security headers
res.setHeader('X-Frame-Options', 'DENY');
res.setHeader('Strict-Transport-Security', 'max-age=31536000');
```

### 6. Vulnerable and Outdated Components
**Risk**: Using libraries with known vulnerabilities.

**Mitigation**:
- Regular dependency updates
- Security audit of npm packages
- Use of established, well-maintained libraries
- Version pinning in package.json
- Regular security testing

**Best Practices**:
```bash
# Check for vulnerabilities
npm audit

# Update dependencies
npm update

# Audit production dependencies only
npm audit --production
```

### 7. Authentication Failures
**Risk**: Weak authentication mechanisms.

**Mitigation**:
- Multi-factor authentication (2FA) with email or TOTP
- Google OAuth 2.0 integration
- Secure password requirements
- Password hashing with bcrypt
- Account lockout after failed attempts
- Session timeout (24 hours for JWT)
- Refresh token rotation

**Features**:
- Email OTP verification
- Google Authenticator (TOTP) support
- Backup codes for 2FA recovery
- Secure password reset flow

### 8. Data Integrity Failures
**Risk**: Malicious modification of data in transit or at rest.

**Mitigation**:
- HTTPS/TLS for data in transit
- JWT signature verification
- Payload size limits (10KB)
- Type validation on all inputs
- Database indexes for data consistency
- Audit logging for sensitive operations

**Implementation**:
```typescript
// Payload size limit
app.use(express.json({ limit: '10kb' }));

// JWT signature verification
jwt.verify(token, JWT_SECRET);
```

### 9. Logging and Monitoring Failures
**Risk**: Inability to detect or respond to security incidents.

**Mitigation**:
- Comprehensive error logging
- Failed login attempt tracking
- Sensitive operations logged (2FA setup, payment)
- Timestamp on all log entries
- No sensitive data in logs

**Best Practices**:
```typescript
// Log security events
console.log('Failed login attempt for:', email);
console.log('2FA setup completed for user:', userId);
```

### 10. Server-Side Request Forgery (SSRF)
**Risk**: Application making requests to unintended destinations.

**Mitigation**:
- URL validation for external requests
- Whitelist allowed external URLs
- Timeout on external requests
- No user-controlled URLs in critical operations

## Additional Security Measures

### CSRF Protection
- SameSite cookies (Strict by default)
- CSRF tokens on state-changing operations (frontend handles)
- POST-only sensitive endpoints

### Security Headers
```
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
X-XSS-Protection: 1; mode=block
Strict-Transport-Security: max-age=31536000
Content-Security-Policy: default-src 'self'
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=()
```

### API Security
- Versioning (v1, v2, etc.)
- Deprecation warnings
- Rate limiting per IP
- API key validation for external integrations
- CORS whitelist

### Database Security
- MongoDB connection over TLS
- Database user with limited permissions
- Regular backups
- Encrypted sensitive fields
- SQL injection prevention (parameterized queries)

### Payment Security
- PCI DSS compliance (delegated to MoMo)
- No credit card storage
- Signature verification for MoMo IPN
- Transaction logging
- Amount validation

## Security Checklist

### Before Deployment
- [ ] Generate strong JWT secret (min 32 characters)
- [ ] Generate strong refresh token secret
- [ ] Generate strong session secret
- [ ] Configure Google OAuth credentials
- [ ] Configure MoMo payment gateway credentials
- [ ] Configure email service credentials
- [ ] Enable HTTPS/TLS
- [ ] Set secure CORS origin
- [ ] Configure rate limiting thresholds
- [ ] Enable database encryption
- [ ] Set up monitoring and alerting
- [ ] Review all environment variables
- [ ] Run security audit on dependencies

### Production Settings
- NODE_ENV=production
- Disable stack traces
- Enable request logging
- Enable database query logging
- Configure email for alerts
- Set up monitoring dashboard
- Enable database backups
- Configure log rotation

## Testing Security

### Manual Testing
1. Test invalid JWT tokens
2. Test missing authorization header
3. Test rate limiting
4. Test password strength validation
5. Test account lockout
6. Test 2FA bypass attempts
7. Test SQL injection in search
8. Test XSS in product names

### Automated Testing
```bash
# Run security audit
npm audit

# Check for vulnerable packages
npm audit --audit-level=moderate

# OWASP dependency checker
# npm install -g snyk
# snyk test
```

## Incident Response

### Breach Detection
- Monitor for unusual login patterns
- Alert on multiple failed logins
- Alert on password changes
- Monitor for token generation anomalies

### Response Steps
1. Invalidate all tokens for affected user
2. Force password reset
3. Notify user of breach
4. Review access logs
5. Patch vulnerability
6. Update firewall rules
7. Update monitoring alerts

## References
- OWASP Top 10: https://owasp.org/www-project-top-ten/
- OWASP Authentication Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
- Node.js Security Best Practices: https://nodejs.org/en/docs/guides/nodejs-security/
- Express Security: https://expressjs.com/en/advanced/best-practice-security.html
