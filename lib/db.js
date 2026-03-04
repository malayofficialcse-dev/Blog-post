import mongoose from "mongoose";

const connectDB = async () => {
    if (mongoose.connection.readyState >= 1) {
        return;
    }
    // environment variable is named MONGO_URI in .env.local
    return mongoose.connect(process.env.MONGO_URI);
};

export default connectDB;