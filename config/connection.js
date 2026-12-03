const mongoose = require('mongoose');

//wrap it in a function , connected to my cluster, mongodb atlas
const connectDB = async () => {
    try {
        const connect = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB connected: ${connect.connection.host}`);
    } catch (error) {
        console.error(`MongoDB error: ${error.message}`);
        //kill
        process.exit(1);
    }
};

//export it 
module.exports = connectDB;
