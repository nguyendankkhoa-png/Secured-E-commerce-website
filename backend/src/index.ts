import 'dotenv/config'
import { createApp } from './config/app'
import connectDB from './config/database'

const PORT = process.env.PORT || 3001

const start = async () => {
  try {
    // Connect to MongoDB
    await connectDB()

    // Create Express app
    const app = createApp()

    // Start server
    app.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT}`)
      console.log(`🔐 Environment: ${process.env.NODE_ENV || 'development'}`)
      console.log(`📡 Database: ${process.env.DATABASE_URL}`)
    })
  } catch (error) {
    console.error('❌ Failed to start server:', error)
    process.exit(1)
  }
}

start()
