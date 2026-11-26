const staffService = require("../services/staff_service");

const createEmployee = async (req, res) => {
    const response = await staffService.createEmployee(req.body, req.user.id);
    return res.status(201).json({
        status: 201,
        message: "Employee created successfully",
        data: response,
    });
};

const getAllStaff = async (req, res) => {
    const response = await staffService.getAllStaff(req.user.id);
    return res.status(200).json({
        status: 200,
        message: "Staff retrieved successfully",
        data: response,
    });
};

const getStaffById = async (req, res) => {
    const response = await staffService.getStaffById(req.params.id, req.user.id);
    return res.status(200).json({
        status: 200,
        data: response,
    });
};

const updateStaff = async (req, res) => {
    const response = await staffService.updateStaff(req.params.id, req.body, req.user.id);
    return res.status(200).json({
        status: 200,
        message: "Staff updated successfully",
        data: response,
    });
};

const toggleStaffStatus = async (req, res) => {
    const response = await staffService.toggleStaffStatus(req.params.id, req.user.id);
    return res.status(200).json({
        status: 200,
        message: `Staff status updated to ${response.status}`,
        data: response,
    });
};

const deleteStaff = async (req, res) => {
    const response = await staffService.deleteStaff(req.params.id, req.user.id);
    return res.status(200).json({
        status: 200,
        message: response.message || "Staff removed successfully",
        data: response,
    });
};

module.exports = {
    createEmployee,
    getAllStaff,
    getStaffById,
    updateStaff,
    toggleStaffStatus,
    deleteStaff,
};
