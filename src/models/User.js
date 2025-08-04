import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
    },
    dateOfBirth: {
        type: String
    },
    address: {
        type: String
    },
    phone: {
        type: String
    },
    state: {
        type: String
    },
    zipCode: {
        type: String
    },
    email: {
        type: String,
        unique: true
    },
    gender: {
        type: String
    },
    userType: {
        type: String,
        required: true
    },
    city: {
        type: String
    },
    
    agent: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Agent'
    }
})

export default mongoose.model('User', userSchema) 