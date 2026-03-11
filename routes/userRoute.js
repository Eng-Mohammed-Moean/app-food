const express = require("express");
const { getUserController, updateUserController, updatePasswordController, resetPasswordController } = require("../controllers/userController");
const authMiddlewares = require("../middlewares/authMiddlewares");
const router = express.Router();

// get user details

router.get('/getUser', authMiddlewares, getUserController)

// update user details

router.put('/updateUser', authMiddlewares, updateUserController)

//update user password
router.put('/updatePassword', authMiddlewares, updatePasswordController)

// reset password
router.post('/resetPassword', authMiddlewares, resetPasswordController)



module.exports = router;