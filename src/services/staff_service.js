const StaffRepository = require("../repositories/staff_repository");
const ExpressError = require("../utils/express_error");

class StaffService {
    async createEmployee(data, companyId) {
        const { email } = data;
        const name = data.name || data.fullName;
        if (!name || !name.trim()) {
            throw new ExpressError(400, "Full Name is required");
        }
        if (!email || !email.trim()) {
            throw new ExpressError(400, "Email is required");
        }

        const existing = await StaffRepository.findByEmail(email.trim());
        if (existing) {
            throw new ExpressError(409, "Staff with this email already exists");
        }

        const payload = {
            name: name.trim(),
            email: email.trim(),
            phoneNumber: data.phoneNumber ? String(data.phoneNumber).trim() : null,
            role: data.role || "Agent",
            status: data.status || "Active",
            permission: data.permission || data.permissions || [],
            companyId,
        };

        const response = await StaffRepository.create(payload);
        return response;
    }

    async getAllStaff(companyId) {
        return await StaffRepository.findByCompanyId(companyId);
    }

    async getStaffById(id, companyId) {
        const staff = await StaffRepository.findByIdAndCompanyId(id, companyId);
        if (!staff) {
            throw new ExpressError(404, "Staff member not found");
        }
        return staff;
    }

    async updateStaff(id, data, companyId) {
        const staff = await StaffRepository.findByIdAndCompanyId(id, companyId);
        if (!staff) {
            throw new ExpressError(404, "Staff member not found");
        }

        const updateData = {};
        if (data.name || data.fullName) updateData.name = (data.name || data.fullName).trim();
        if (data.email) updateData.email = data.email.trim();
        if (data.phoneNumber !== undefined) updateData.phoneNumber = String(data.phoneNumber).trim();
        if (data.role) updateData.role = data.role;
        if (data.status) updateData.status = data.status;
        if (data.permission !== undefined) updateData.permission = data.permission;

        await staff.update(updateData);
        return staff;
    }

    async toggleStaffStatus(id, companyId) {
        const staff = await StaffRepository.findByIdAndCompanyId(id, companyId);
        if (!staff) {
            throw new ExpressError(404, "Staff member not found");
        }

        const newStatus = staff.status === "Active" ? "Disable" : "Active";
        await staff.update({ status: newStatus });
        return staff;
    }

    async deleteStaff(id, companyId) {
        const staff = await StaffRepository.findByIdAndCompanyId(id, companyId);
        if (!staff) {
            throw new ExpressError(404, "Staff member not found");
        }

        await staff.destroy();
        return { id, message: "Staff removed successfully" };
    }
}

module.exports = new StaffService();
