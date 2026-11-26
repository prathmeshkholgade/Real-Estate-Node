
const authRepository = require("../repositories/auth_repository");
const bcrypt = require("bcrypt");
const { generateToken } = require("../utils/helper");
const ExpressError = require("../utils/express_error");
const { Roles } = require("../models");

class AuthService {

    async createUser(data) {
        const { fullName, email, phone, password, role_id } = data;

        const isEmailExist = await authRepository.findByEmail(email);

        if (isEmailExist) {
            throw new ExpressError(
                409,
                "User already exists with this email"
            );
        }

        const isPhoneExist = await authRepository.findByPhone(phone);

        if (isPhoneExist) {
            throw new ExpressError(
                409,
                "User already exists with this phone number"
            );
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await authRepository.create({
            fullName,
            email,
            phone,
            role_id,
            password: hashedPassword
        });

        const token = generateToken(user.id);

        return {
            id: user.id,
            fullName: user.fullName,
            email: user.email,
            phone: user.phone,
            role_id: user.role_id,
            token
        };
    }

    async logIn(data) {
        const { email, password } = data;

        const user = await authRepository.findByEmail(email, {
            include: [{
                model: Roles, as: "role"
            }]
        });
        console.log(user);
        if (!user) {
            throw new ExpressError(
                401,
                "Invalid email or password"
            );
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            throw new ExpressError(
                401,
                "Invalid email or password"
            );
        }

        const token = generateToken(user.id);

        return {
            token,
            user: {
                id: user.id,
                fullName: user.fullName,
                email: user.email,
                roleName: user.role.role_name,
                role_id: user.role_id,
            }
        };
    }

    async getUserProfile(id) {
        const user = await authRepository.findById(id, {
            attributes: {
                exclude: ["password", "updatedAt", "createdAt"]
            },
            include: [{ model: Roles, as: "role" }]
        });
        if (!user) {
            throw new ExpressError(404, "User not found");
        }
        return user.toJSON();
    }

    async updateUserProfile(id, data) {
        const user = await authRepository.findById(id);
        if (!user) {
            throw new ExpressError(404, "User not found");
        }

        const { fullName, phone, email, about_me, profile_photo } = data;

        if (email && email !== user.email) {
            const existingEmail = await authRepository.findByEmail(email);
            if (existingEmail && existingEmail.id !== id) {
                throw new ExpressError(409, "Email is already taken by another user");
            }
        }

        if (phone && phone !== user.phone) {
            const existingPhone = await authRepository.findByPhone(phone);
            if (existingPhone && existingPhone.id !== id) {
                throw new ExpressError(409, "Phone number is already taken by another user");
            }
        }

        const updateFields = {};
        if (fullName !== undefined) updateFields.fullName = fullName.trim();
        if (email !== undefined) updateFields.email = email.trim();
        if (phone !== undefined) updateFields.phone = phone.trim();
        if (about_me !== undefined) updateFields.about_me = about_me;
        if (profile_photo !== undefined) updateFields.profile_photo = profile_photo;

        await user.update(updateFields);

        return await this.getUserProfile(id);
    }

    async changePassword(id, data) {
        const { currentPassword, newPassword } = data;

        if (!currentPassword || !newPassword) {
            throw new ExpressError(400, "Current password and new password are required");
        }

        if (newPassword.length < 6) {
            throw new ExpressError(400, "New password must be at least 6 characters long");
        }

        const user = await authRepository.findById(id);
        if (!user) {
            throw new ExpressError(404, "User not found");
        }

        const isMatch = await bcrypt.compare(currentPassword, user.password);
        if (!isMatch) {
            throw new ExpressError(400, "Incorrect current password");
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await user.update({ password: hashedPassword });

        return { success: true, message: "Password updated successfully" };
    }
}

module.exports = new AuthService();
