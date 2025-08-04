import mongoose from "mongoose"

const userAccountSchema = new mongoose.Schema({
    accountName: {
        type: String,
    },
    accountType: {
        type: String,
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
})

export default mongoose.model('UserAccount', userAccountSchema) 