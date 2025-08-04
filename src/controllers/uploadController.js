import multer from "multer"
import path from "path"
import { fileURLToPath } from 'url'
import fs from 'fs'
import { Worker } from 'worker_threads'
import { dbName } from '../constants.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Configure multer
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/')
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname))
    }
})

const fileFilter = (req, file, cb) => {

    if (file.mimetype === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' || 
        file.mimetype === 'text/csv' ||
        file.originalname.endsWith('.xlsx') ||
        file.originalname.endsWith('.csv')) {
        cb(null, true)
    } else {
        cb(new Error('Only XLSX and CSV files are allowed!'), false)
    }
}

export const upload = multer({ 
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 10 * 1024 * 1024 // 10MB limit
    }
})

if (!fs.existsSync('uploads')) {
    fs.mkdirSync('uploads')
}

// Upload file controller
export const uploadFile = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'No file uploaded'
            })
        }

        const fileInfo = {
            originalName: req.file.originalname,
            filename: req.file.filename,
            size: req.file.size,
            mimetype: req.file.mimetype,
            path: req.file.path
        }

        console.log('File uploaded:', fileInfo)

        // Process file using worker thread
        const worker = new Worker('./src/workers/fileProcessor.js', {
            workerData: {
                filePath: req.file.path,
                mongoUrl: process.env.MONGO_URL,
                dbName: dbName
            }
        })

        worker.on('message', (result) => {
            if (result.success) {
                console.log('File processed successfully:', result.data)
                res.status(200).json({
                    success: true,
                    message: 'File uploaded and processed successfully',
                    data: {
                        fileInfo: fileInfo,
                        processingResults: result.data
                    }
                })
            } else {
                console.error('Worker error:', result.error)
                res.status(500).json({
                    success: false,
                    message: 'Error processing file',
                    error: result.error
                })
            }
        })

    } catch (error) {
        console.error('Upload error:', error)
        res.status(500).json({
            success: false,
            message: 'Error uploading file',
            error: error.message
        })
    }
} 