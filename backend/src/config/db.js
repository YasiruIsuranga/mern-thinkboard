import mongoose from 'mongoose';

export const ConnectDB = async() => {

    try {
        await mongoose.connect(process.env.MONGO_URL);

        console.log("MONGODB CONNECTED SUCCESSFULLY !")
    } catch (e) {
        console.log("Failed to connect mongodb", e);
        process.exit(1);
    }
}
