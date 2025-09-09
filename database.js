const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect('mongodb+srv://swethasuvi341_db_user:Giw87usTf2XxhCz1@cluster0.ngiaxcy.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0', {
      serverSelectionTimeoutMS: 5000,
      
    });
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error.message);    
    throw error;
  }
};

module.exports = connectDB;

