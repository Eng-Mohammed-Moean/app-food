const userModel = require("../models/userModel");
const bcrypt = require("bcrypt");
const getUserController = async (req, res) => {
    try {
        const userId = req.user.userId; // Assuming the user ID is stored in the token

        // Fetch user details from the database using the user ID
        const user = await userModel.findById(userId); // Exclude password from the response
        // validate 
        if (!user) {
            return res.status(404).send({
                success: false,
                message: "User not found"
            });
        }
        // hidden password
        user.password = undefined;
        // Send user details in the response
        res.status(200).send({
            success: true,
            message: "User data fetched successfullyyy",
            user
        });
    } catch (error) {
        res.status(500).send({
            success: false,
            message: "Error fetching user data",
            error: error.message
        });
    }
}

// update user 

const updateUserController = async (req, res) => {
    try {
        const userId = req.user.userId; // Assuming the user ID is stored in the token
        const { userName, email, phoneNumber } = req.body; // Get updated name, email, and phone number from the request body

        // Update user details in the database using the user ID
        const updatedUser = await userModel.findByIdAndUpdate(
            userId,
            { userName, email, phoneNumber },
            { new: true } // Return the updated document
        );
        // validate
        if (!updatedUser) {
            return res.status(404).send({
                success: false,
                message: "User not found"
            });
        }
        // hidden password
        updatedUser.password = undefined;
        // Send updated user details in the response
        res.status(200).send({
            success: true,
            message: "User data updated successfully",
            user: updatedUser
        });
    } catch (error) {
        res.status(500).send({
            success: false,
            message: "Error updating user data",
            error: error.message
        });
    }
}

// update user password

const updatePasswordController = async (req, res) => {
    try {
        const userId = req.user.userId; // Assuming the user ID is stored in the token
        const { oldPassword, newPassword } = req.body; // Get old and new passwords from the request body 
        // Fetch user details from the database using the user ID
        const user = await userModel.findById(userId); // Include password for verification
        // validate 
        if (!user) {
            return res.status(404).send({
                success: false,
                message: "User not found"
            });
        }
        // Compare old password with the stored password
        const isMatch = await bcrypt.compare(oldPassword, user.password);
        if (!isMatch) {
            return res.status(400).send({
                success: false,
                message: "Old password is incorrect"
            });
        }
        // Hash the new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        // Update the user's password in the database
        user.password = hashedPassword;
        await user.save();
        // Send success response
        res.status(200).send({
            success: true,
            message: "Password updated successfully"
        });
    } catch (error) {
        res.status(500).send({
            success: false,
            message: "Error updating password",
            error: error.message
        });
    }
}

const resetPasswordController = async (req, res) => {
    try {
        const { email, newPassword, answers } = req.body;
        // validate
        if (!email || !newPassword || !answers) {
            return res.status(400).send({
                success: false,
                message: "Please fill all the fields"
            });
        }
        // Find the user by email
        const user = await userModel.findOne({ email, answers }); // Include answers for verification
        if (!user) {
            return res.status(404).send({
                success: false,
                message: "User not found with this email"
            });
        }
        // Check if the provided answers match the stored answers
        if (user.answers !== answers) {
            return res.status(400).send({
                success: false,
                message: "Incorrect answers"
            });
        }
        // Hash the new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        // Update the user's password in the database
        user.password = hashedPassword;
        await user.save();
        // Send success response
        res.status(200).send({
            success: true,
            message: "Password reset successfully"
        });
    } catch (error) {
        res.status(500).send({
            success: false,
            message: "Error resetting password",
            error: error.message
        });
    }
}


module.exports = { getUserController, updateUserController, updatePasswordController, resetPasswordController };


