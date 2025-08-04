import mongoose from "mongoose"

const lobSchema = new mongoose.Schema({
    categoryName: {
        type: String,
    }
})

export default mongoose.model('LOB', lobSchema) 