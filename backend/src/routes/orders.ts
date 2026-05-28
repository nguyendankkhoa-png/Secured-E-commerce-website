import { Router, Request, Response } from 'express'
import { validateToken } from '@middleware/auth'
import Order from '@models/Order'
import Cart from '@models/Cart'
import { AppError } from '@middleware/errorHandler'

const router = Router()

// Get user's orders
router.get('/', validateToken, async (req: Request, res: Response) => {
  try {
    const { userId } = req
    const { status, limit = 10, page = 1 } = req.query

    let query: any = { userId }

    if (status) {
      query.status = status
    }

    const skip = (parseInt(page as string) - 1) * parseInt(limit as string)

    const orders = await Order.find(query)
      .limit(parseInt(limit as string))
      .skip(skip)
      .sort({ createdAt: -1 })

    const total = await Order.countDocuments(query)

    res.json({
      success: true,
      orders,
      pagination: {
        total,
        pages: Math.ceil(total / parseInt(limit as string))
      }
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

// Create order
router.post('/', validateToken, async (req: Request, res: Response) => {
  try {
    const { userId } = req
    const { shippingAddress, paymentMethod } = req.body

    if (!shippingAddress || !paymentMethod) {
      throw new AppError('Shipping address and payment method are required', 400)
    }

    // Get cart
    const cart = await Cart.findOne({ userId })
    if (!cart || cart.items.length === 0) {
      throw new AppError('Cart is empty', 400)
    }

    // Calculate total
    const total = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0)

    // Create order
    const order = new Order({
      userId,
      items: cart.items,
      total,
      shippingAddress,
      paymentMethod,
      status: 'pending',
      paymentStatus: 'pending'
    })

    await order.save()

    // Clear cart
    cart.items = []
    await cart.save()

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      order
    })
  } catch (error: any) {
    res.status(error.status || 500).json({
      success: false,
      message: error.message
    })
  }
})

// Get order details
router.get('/:id', validateToken, async (req: Request, res: Response) => {
  try {
    const { userId } = req
    const order = await Order.findOne({
      _id: req.params.id,
      userId
    })

    if (!order) {
      throw new AppError('Order not found', 404)
    }

    res.json({
      success: true,
      order
    })
  } catch (error: any) {
    res.status(error.status || 500).json({
      success: false,
      message: error.message
    })
  }
})

// Cancel order
router.post('/:id/cancel', validateToken, async (req: Request, res: Response) => {
  try {
    const { userId } = req
    const order = await Order.findOne({
      _id: req.params.id,
      userId
    })

    if (!order) {
      throw new AppError('Order not found', 404)
    }

    if (order.status !== 'pending') {
      throw new AppError('Cannot cancel order with current status', 400)
    }

    order.status = 'cancelled'
    await order.save()

    res.json({
      success: true,
      message: 'Order cancelled successfully',
      order
    })
  } catch (error: any) {
    res.status(error.status || 500).json({
      success: false,
      message: error.message
    })
  }
})

export default router
