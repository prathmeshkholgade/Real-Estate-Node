const authService = require("../services/auth_service");
const uploadToCloudinary = require("../utils/upload_to_cloudinary");

const createUser = async (req, res, next) => {
    const user = await authService.createUser(req.body);

    return res.status(201).json({
        success: true,
        message: "User created successfully",
        data: user
    });

};

const logIn = async (req, res, next) => {
    const result = await authService.logIn(req.body);
    return res.status(200).json({
        success: true,
        message: "User logged in successfully",
        ...result
    });
};

const getUserProfile = async (req, res, next) => {
    const result = await authService.getUserProfile(req.user.id);
    return res.status(200).json({
        success: true,
        message: "profile fetched in successfully",
        user: { ...result }
    });
};

const updateUserProfile = async (req, res, next) => {
    const result = await authService.updateUserProfile(req.user.id, req.body);
    return res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        user: result,
    });
};

const changePassword = async (req, res, next) => {
    const result = await authService.changePassword(req.user.id, req.body);
    return res.status(200).json(result);
};

const uploadAvatar = async (req, res, next) => {
    if (!req.file) {
        return res.status(400).json({
            success: false,
            message: "No avatar image file uploaded",
        });
    }

    const uploaded = await uploadToCloudinary(req.file, "avatars");
    const result = await authService.updateUserProfile(req.user.id, {
        profile_photo: uploaded.url,
    });

    return res.status(200).json({
        success: true,
        message: "Avatar uploaded successfully",
        avatar_url: uploaded.url,
        user: result,
    });
};

module.exports = {
    createUser,
    logIn,
    getUserProfile,
    updateUserProfile,
    changePassword,
    uploadAvatar,
};


























