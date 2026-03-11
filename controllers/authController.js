const userModel = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


// Register controller
const registerController = async (req, res) => {

    try {
        const { userName, email, password, address, phoneNumber, answers } = req.body;
        // validation
        if (!userName || !email || !password || !address || !phoneNumber || !answers) {
            return res.status(400).send({
                success: false,
                message: "Please fill all the fields"
            })
        }
        // check user
        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.status(409).send({
                success: false,
                message: "User already exists"
            })
        }
        // hash password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        // register user
        const user = await userModel.create({
            userName,
            email,
            password: hashedPassword,
            address,
            phoneNumber,
            answers
        })
        res.status(201).send({
            success: true,
            message: "User registered successfully",
            user
        })

    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            message: "Error in register", error
        })
    }
}

// Login controller

const loginController = async (req, res) => {

    try {
        const { email, password } = req.body;
        // validation
        if (!email || !password) {
            return res.status(400).send({
                success: false,
                message: "Please fill all the fields"
            })
        }
        // check user
        const user = await userModel.findOne({ email }, { password: 1 });
        if (!user) {
            return res.status(404).send({
                success: false,
                message: "User not found with this email"
            })
        }

        // compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).send({
                success: false,
                message: "Invalid password"
            })
        }

        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        user.password = undefined;
        res.status(200).send({
            success: true,
            message: "User logged in successfully",
            token,
            user
        })

    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            message: "Error in login", error
        })
    }

}
module.exports = { registerController, loginController };