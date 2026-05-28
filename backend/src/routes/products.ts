import { Router, Request, Response } from 'express'
import Product from '@models/Product'
import { AppError } from '@middleware/errorHandler'

const router = Router()

// Get all products with filtering and search
router.get('/', async (req: Request, res: Response) => {
  try {
    const { search, category, limit = 20, page = 1 } = req.query

    let query: any = {}

    if (search) {
      query.$text = { $search: search as string }
    }

    if (category) {
      query.category = category
    }

    const skip = (parseInt(page as string) - 1) * parseInt(limit as string)

    const products = await Product.find(query)
      .limit(parseInt(limit as string))
      .skip(skip)
      .sort({ createdAt: -1 })

    const total = await Product.countDocuments(query)

    res.json({
      success: true,
      products,
      pagination: {
        total,
        pages: Math.ceil(total / parseInt(limit as string)),
        currentPage: parseInt(page as string)
      }
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
})

// Get single product
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const product = await Product.findById(req.params.id)

    if (!product) {
      throw new AppError('Product not found', 404)
    }

    res.json({
      success: true,
      product
    })
  } catch (error: any) {
    res.status(error.status || 500).json({
      success: false,
      message: error.message
    })
  }
})

// Create product (admin only - for testing)
router.post('/', async (req: Request, res: Response) => {
  try {
    const { name, description, price, category, image, stock } = req.body

    if (!name || !description || price === undefined || !category) {
      throw new AppError('Missing required fields', 400)
    }

    const product = new Product({
      name,
      description,
      price: parseFloat(price),
      category,
      image: image || 'https://via.placeholder.com/300',
      stock: stock || 0
    })

    await product.save()

    res.status(201).json({
      success: true,
      product
    })
  } catch (error: any) {
    res.status(error.status || 500).json({
      success: false,
      message: error.message
    })
  }
})

export default router
