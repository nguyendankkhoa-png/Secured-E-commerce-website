import mongoose, { Schema, Document } from 'mongoose'

export interface ICartItem {
  productId: mongoose.Types.ObjectId
  productName: string
  price: number
  quantity: number
  image: string
}

export interface ICart extends Document {
  userId: mongoose.Types.ObjectId
  items: ICartItem[]
  createdAt: Date
  updatedAt: Date
}

const cartSchema = new Schema<ICart>(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true
    },
    items: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Product',
          required: true
        },
        productName: String,
        price: Number,
        quantity: { type: Number, default: 1, min: 1 },
        image: String
      }
    ]
  },
  { timestamps: true }
)

export default mongoose.model<ICart>('Cart', cartSchema)
