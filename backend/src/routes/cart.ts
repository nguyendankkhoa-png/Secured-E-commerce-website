import { Router, Request, Response } from 'express'
import { validateToken } from '@middleware/auth'
import Cart from '@models/Cart'
import Product from '@models/Product'
import { AppError } from '@middleware/errorHandler'

const router = Router()

// Get user's cart
router.get('/', validateToken, async (req: Request, res: Response) => {
  try {
    const { userId } = req

    let cart = await Cart.findOne({ userId })

    if (!cart) {
      cart = new Cart({ userId, items: [] })
      await cart.save()
    }

    res.json({
      success: true,
      items: cart.items,
      total: cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

// Add to cart
router.post('/', validateToken, async (req: Request, res: Response) => {
  try {
    const { userId } = req
    const { productId, quantity } = req.body

    if (!productId || !quantity) {
      throw new AppError('Product ID and quantity are required', 400)
    }

    // Get product
    const product = await Product.findById(productId)
    if (!product) {
      throw new AppError('Product not found', 404)
    }

    if (product.stock < quantity) {
      throw new AppError('Insufficient stock', 400)
    }

    let cart = await Cart.findOne({ userId })
    if (!cart) {
      cart = new Cart({ userId, items: [] })
    }

    // Check if product already in cart
    const existingItem = cart.items.find(item => item.productId.toString() === productId)

    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      cart.items.push({
        productId,
        productName: product.name,
        price: product.price,
        quantity,
        image: product.image
      })
    }

    await cart.save()

    res.json({
      success: true,
      message: 'Product added to cart',
      items: cart.items
    })
  } catch (error: any) {
    res.status(error.status || 500).json({
      success: false,
      message: error.message
    })
  }
})

// Update cart item
router.put('/:itemId', validateToken, async (req: Request, res: Response) => {
  try {
    const { userId } = req
    const { quantity } = req.body

    const cart = await Cart.findOne({ userId })
    if (!cart) {
      throw new AppError('Cart not found', 404)
    }

    const item = cart.items.find(i => i._id?.toString() === req.params.itemId)
    if (!item) {
      throw new AppError('Item not found in cart', 404)
    }

    if (quantity <= 0) {
      cart.items = cart.items.filter(i => i._id?.toString() !== req.params.itemId)
    } else {
      item.quantity = quantity
    }

    await cart.save()

    res.json({
      success: true,
      message: 'Cart updated',
      items: cart.items
    })
  } catch (error: any) {
    res.status(error.status || 500).json({
      success: false,
      message: error.message
    })
  }
})

// Remove from cart
router.delete('/:itemId', validateToken, async (req: Request, res: Response) => {
  try {
    const { userId } = req

    const cart = await Cart.findOne({ userId })
    if (!cart) {
      throw new AppError('Cart not found', 404)
    }

    cart.items = cart.items.filter(item => item._id?.toString() !== req.params.itemId)
    await cart.save()

    res.json({
      success: true,
      message: 'Item removed from cart',
      items: cart.items
    })
  } catch (error: any) {
    res.status(error.status || 500).json({
      success: false,
      message: error.message
    })
  }
})

export default router
