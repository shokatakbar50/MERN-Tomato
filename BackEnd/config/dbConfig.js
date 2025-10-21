import mongoose from "mongoose";

const Connection = async () => {
  await mongoose.connect(process.env.MONGO_URI).then(() => console.log("Connected established to MongoDB"));
};

export default Connection;