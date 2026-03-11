const mongoose = require('mongoose');

// Define the User schema
const userSchema = new mongoose.Schema({
    userName: {
        type: String,
        required: [true, "User name is required"]
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true
    },
    password: {
        type: String,
        required: [true, "Password is required"]
    },
    address: {
        type: Array,
        required: [true, "Address is required"]
    },
    phoneNumber: {
        type: String,
        required: [true, "Phone number is required"]
    },
    userType: {
        type: String,
        required: [true, "User type is required"],
        enum: ["admin", "customer", "vendor", "driver"],
        default: "customer"
    },
    profile: {
        type: String,
        required: [true, "Profile is required"],
        default: "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png"
    },
    answers: {
        type: String,
        required: [true, "Answers are required"]
    }
}
    , { timestamps: true })

// export the model

module.exports = mongoose.model("User", userSchema);