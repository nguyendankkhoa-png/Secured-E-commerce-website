import mongoose, { Schema, Document } from 'mongoose'

export interface IPayment extends Document {
  userId: mongoose.Types.ObjectId
  orderId: mongoose.Types.ObjectId
  amount: number
  currency: string
  paymentMethod: string
  status: 'pending' | 'completed' | 'failed'
  transactionId?: string
  momoTransId?: string
  momoResultCode?: string
  metadata?: any
  createdAt: Date
  updatedAt: Date
}

const paymentSchema = new Schema<IPayment>(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    orderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
      required: true
    },
    amount: { type: Number, required: true, min: 0 },
    currency: { type: String, default: 'VND' },
    paymentMethod: { type: String, required: true },
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed'],
      default: 'pending'
    },
    transactionId: String,
    momoTransId: String,
    momoResultCode: String,
    metadata: mongoose.Schema.Types.Mixed
  },
  { timestamps: true }
)

// Index for queries
paymentSchema.index({ userId: 1, createdAt: -1 })
paymentSchema.index({ orderId: 1 })
paymentSchema.index({ momoTransId: 1 })

export default mongoose.model<IPayment>('Payment', paymentSchema)
