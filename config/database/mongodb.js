import mongoose from "mongoose";
import { DB_URI, NODE_ENV } from '../env.js'

console.log('DB_URI:', DB_URI);

if (!DB_URI) {
    console.error(`DB_URI is missing. Current process.env:`, process.env);
    throw new Error('Please define the MONGODB_URI environment variable inside your .env file');
}

const connectToDatabase = async () => {
    try {
        await mongoose.connect(DB_URI)
        console.log(`connected to database in ${NODE_ENV} mode `)
    } catch (error) {
        console.error('Error connecting to database : ', error)
        process.exit(1);
    }
}

export default connectToDatabase