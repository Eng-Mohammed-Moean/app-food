const mongoose = require('mongoose');
const color = require('colors');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DB_URL)
        console.log("Connected to DB".bgGreen + " to MongoDB at host: " + mongoose.connection.host.bgCyan)
    } catch (error) {
        console.log(error, color.bgRed)
    }
}

module.exports = connectDB; 