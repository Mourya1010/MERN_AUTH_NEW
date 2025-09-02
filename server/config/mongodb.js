// import mongoose from "mongoose";

// const connectDB = async ()=>{
//     mongoose.connection.on('connected',()=>console.log("Database Connected"));

//     await mongoose.connect(`${process.env.MONGODB_URI}/mernauth`);
// }

// export default connectDB;


import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(`${process.env.MONGODB_URI}/mernauth`, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (err) {
    console.error("MongoDB connection failed:", err);
    throw err; // IMPORTANT: rethrow so server stops
  }
};

export default connectDB;
