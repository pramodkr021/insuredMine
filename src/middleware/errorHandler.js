import multer from "multer"

export const errorHandler = (error, req, res, next) => {
    if (error instanceof multer.MulterError) {
        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({
                success: false,
                message: 'File too large. Maximum size is 10MB'
            })
        }
    }
    
    if (error.message === 'Only XLSX and CSV files are allowed!') {
        return res.status(400).json({
            success: false,
            message: error.message
        })
    }
    
    next(error)
} 