import express from "express"
import routes from "./routes/index.js"
import { errorHandler } from "./middleware/errorHandler.js"

const app = express()

// Middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Mount API routes
app.use('/api', routes)

// Error handling middleware
app.use(errorHandler)

export default app