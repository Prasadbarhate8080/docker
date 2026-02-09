import mongoose from "mongoose";

export const dbConnect = async () => {
    try {
        const connection= await mongoose.connect("mongodb://admin:qwerty@localhost:27017/docker-db?authSource=admin")
        console.log("mongodb Connected")
        return connection;
    } catch (error) {
        console.log("error in connecting to mongodb",error);
        return
    }
}