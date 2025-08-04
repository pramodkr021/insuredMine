import mongoose from "mongoose"

const carrierSchema = new mongoose.Schema({
    companyName: {
        type: String
    }
})

export default mongoose.model('Carrier', carrierSchema) 