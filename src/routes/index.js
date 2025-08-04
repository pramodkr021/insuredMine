import express from "express"
import uploadRoutes from "./upload.js"
import searchRoutes from "./search.js"
import messageRoutes from "./message.js"

const router = express.Router()


router.use('/upload', uploadRoutes)
router.use('/search', searchRoutes)
router.use('/message', messageRoutes)

export default router 