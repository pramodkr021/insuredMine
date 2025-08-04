import mongoose from "mongoose";
import { dbName } from "../constants.js";

const connectDB = async () => {
    try {
        const mongoURL = process.env.MONGO_URL;
        
        if (!mongoURL) {
            throw new Error("MONGO_URL environment variable is not defined");
        }
        
        const connectionString = `${mongoURL}/${dbName}`;
        
        await mongoose.connect(connectionString);
        
        console.log(`MongoDB connected successfully to database: ${dbName}`);
        
        mongoose.connection.on('error', (err) => {
            console.error('MongoDB connection error:', err);
        });
        
        mongoose.connection.on('disconnected', () => {
            console.log('MongoDB disconnected');
        });
        
    } catch (error) {
        console.error('Failed to connect to MongoDB:', error.message);
        process.exit(1);
    }
};

export default connectDB;