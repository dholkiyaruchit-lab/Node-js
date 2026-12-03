import mongoose from "mongoose";

async function connectDB(){
    try {
        const connect = await mongoose.connect(process.env.MONGO_URI);
        console.log("DB Connected");
        return connect;
    } catch (error) {
        console.log(error);
        throw new Error(error.message);
    }
}
export default connectDB;
