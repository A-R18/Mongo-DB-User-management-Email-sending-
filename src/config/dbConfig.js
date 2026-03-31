import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.CONNECTION_URL);
        console.log(`mongo DB connected!`);
    } catch (error) {
        console.error(`Error\n: ${error.message}`);
        process.exit(1);
    }
}

export default connectDB;