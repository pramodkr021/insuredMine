import mongoose from "mongoose"

const agentSchema = new mongoose.Schema({
    agentName: {
        type: String
    }
})

export default mongoose.model('Agent', agentSchema) 