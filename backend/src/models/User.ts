import mongoose, { Schema, Document } from 'mongoose'

export interface IUser extends Document {
  firstName: string
  lastName: string
  email: string
  password: string
  googleId?: string
  twoFaEnabled: boolean
  twoFaMethod?: 'email' | 'authenticator'
  totpSecret?: string
  emailVerified: boolean
  emailVerificationToken?: string
  lastLogin?: Date
  loginAttempts: number
  lockUntil?: Date
  createdAt: Date
  updatedAt: Date
}

const userSchema = new Schema<IUser>(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email']
    },
    password: { type: String, required: false }, // Not required for Google OAuth
    googleId: { type: String, unique: true, sparse: true },
    twoFaEnabled: { type: Boolean, default: false },
    twoFaMethod: { type: String, enum: ['email', 'authenticator'] },
    totpSecret: { type: String },
    emailVerified: { type: Boolean, default: false },
    emailVerificationToken: { type: String },
    lastLogin: { type: Date },
    loginAttempts: { type: Number, default: 0 },
    lockUntil: { type: Date }
  },
  { timestamps: true }
)

// Indexes for security and performance
userSchema.index({ email: 1 })
userSchema.index({ googleId: 1 })

// Virtual for full name
userSchema.virtual('fullName').get(function() {
  return `${this.firstName} ${this.lastName}`
})

// Don't return password in queries by default
userSchema.methods.toJSON = function() {
  const obj = this.toObject()
  delete obj.password
  delete obj.totpSecret
  delete obj.emailVerificationToken
  return obj
}

export default mongoose.model<IUser>('User', userSchema)
