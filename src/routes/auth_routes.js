
const express = require("express");
const router = express.Router();
const {
    createUser,
    logIn,
    getUserProfile,
    updateUserProfile,
    changePassword,
    uploadAvatar,
} = require("../controller/auth_controller");
const validate = require("../middleware/validate");
const { asyncWrap } = require("../utils/async_wrap");
const { userSchema, loginSchema } = require("../utils/validation");
const { verifyUser } = require("../middleware/middleware");
const upload = require("../middleware/upload");

router.post("/create-user", validate(userSchema), asyncWrap(createUser));
router.post("/login", validate(loginSchema), asyncWrap(logIn));
router.get("/user", verifyUser, asyncWrap(getUserProfile));
router.patch("/profile", verifyUser, asyncWrap(updateUserProfile));
router.post("/change-password", verifyUser, asyncWrap(changePassword));
router.post("/avatar", verifyUser, upload.single("avatar"), asyncWrap(uploadAvatar));

module.exports = router;








