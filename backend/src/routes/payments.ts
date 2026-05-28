import { Router, Request, Response } from 'express'
import { validateToken } from '@middleware/auth'
import Payment from '@models/Payment'
import Order from '@models/Order'
import { createMoMoPayment, verifyMoMoSignature } from '@utils/momo'
import { AppError } from '@middleware/errorHandler'

const router = Router()

// Create MoMo payment
router.post('/momo/create', validateToken, async (req: Request, res: Response) => {
  try {
    const { userId } = req
    const { orderId, amount } = req.body

    if (!orderId || !amount) {
      throw new AppError('Order ID and amount are required', 400)
    }

    // Verify order belongs to user
    const order = await Order.findOne({
      _id: orderId,
      userId
    })

    if (!order) {
      throw new AppError('Order not found', 404)
    }

    if (order.total !== amount) {
      throw new AppError('Amount does not match order total', 400)
    }

    // Create payment record
    const payment = new Payment({
      userId,
      orderId,
      amount,
      paymentMethod: 'momo',
      status: 'pending'
    })

    await payment.save()

    // Generate MoMo payment request
    const momoResponse = await createMoMoPayment({
      orderId: order._id.toString(),
      amount,
      orderInfo: `Payment for Order ${order._id}`,
      returnUrl: `${process.env.CORS_ORIGIN}/checkout/success`,
      notifyUrl: `${process.env.MOMO_IPN_URL}`,
      requestId: payment._id.toString()
    })

    // Save MoMo transaction ID if available
    if (momoResponse.transId) {
      payment.momoTransId = momoResponse.transId
      await payment.save()
    }

    res.json({
      success: true,
      message: 'Payment request created',
      paymentLink: momoResponse.payUrl || momoResponse.deeplink,
      payment
    })
  } catch (error: any) {
    res.status(error.status || 500).json({
      success: false,
      message: error.message
    })
  }
})

// MoMo IPN (Instant Payment Notification) webhook
router.post('/momo/ipn', async (req: Request, res: Response) => {
  try {
    const { orderId, amount, transId, resultCode, signature } = req.body

    // Verify MoMo signature
    const isValid = verifyMoMoSignature(req.body, signature)
    if (!isValid) {
      console.warn('Invalid MoMo signature')
      return res.status(400).json({
        success: false,
        message: 'Invalid signature'
      })
    }

    // Update payment
    const payment = await Payment.findOne({ orderId })
    if (!payment) {
      return res.status(404).json({
        success: false,
        message: 'Payment not found'
      })
    }

    if (resultCode === 0) {
      // Payment successful
      payment.status = 'completed'
      payment.momoTransId = transId
      payment.momoResultCode = resultCode
      await payment.save()

      // Update order
      const order = await Order.findById(orderId)
      if (order) {
        order.paymentStatus = 'completed'
        order.status = 'processing'
        await order.save()
      }
    } else {
      // Payment failed
      payment.status = 'failed'
      payment.momoResultCode = resultCode
      await payment.save()

      // Update order
      const order = await Order.findById(orderId)
      if (order) {
        order.paymentStatus = 'failed'
        await order.save()
      }
    }

    res.json({
      success: true,
      message: 'IPN processed'
    })
  } catch (error: any) {
    console.error('IPN Error:', error)
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

// Get payment history
router.get('/history', validateToken, async (req: Request, res: Response) => {
  try {
    const { userId } = req
    const { limit = 10, page = 1 } = req.query

    const skip = (parseInt(page as string) - 1) * parseInt(limit as string)

    const payments = await Payment.find({ userId })
      .limit(parseInt(limit as string))
      .skip(skip)
      .sort({ createdAt: -1 })

    const total = await Payment.countDocuments({ userId })

    res.json({
      success: true,
      payments,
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

export default router
