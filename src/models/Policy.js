import mongoose from "mongoose"

const policySchema = new mongoose.Schema({

    policyNumber: {
        type: String,
        unique: true
    },
    policyStartDate: {
        type: Date,
    },
    policyEndDate: {
        type: Date,
    },
    categoryName: {
        type: String,
    },

    policyMode: {
        type: Number,
    },
    premiumAmount: {
        type: Number,
    },
    policyType: {
        type: String,
    },
    csr: {
        type: String,
    },
    producer: {
        type: String,
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    agent: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Agent'
    },
    account: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'UserAccount'
    },
    lob: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'LOB'
    }
})

export default mongoose.model('Policy', policySchema) 