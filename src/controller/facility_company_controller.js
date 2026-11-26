const facilityCompanyService = require("../services/facility_company_service");
const uploadToCloudinary = require("../utils/upload_to_cloudinary");

const facilityLogin = async (req, res) => {
    const { email, password } = req.body;
    const result = await facilityCompanyService.facilityLogin(email, password);

    return res.status(200).json({
        success: true,
        message: "Facility management company logged in successfully",
        token: result.token,
        data: result.company,
    });
};

const createFacilityCompany = async (req, res) => {
    let documentUrl = req.body.document_url || null;
    if (req.file) {
        try {
            const uploaded = await uploadToCloudinary(req.file, "facilities/documents");
            documentUrl = uploaded.url;
        } catch (uploadErr) {
            console.error("Facility document upload failed:", uploadErr);
        }
    }

    const payload = {
        ...req.body,
        document_url: documentUrl,
    };

    const result = await facilityCompanyService.createFacilityCompanyByOwner(payload, req.user.id);

    return res.status(201).json({
        success: true,
        message: "Facility management company created successfully. Login credentials generated.",
        data: result.company,
        credentials: result.credentials,
    });
};

const updateFacilityCompany = async (req, res) => {
    let documentUrl = req.body.document_url;
    if (req.file) {
        try {
            const uploaded = await uploadToCloudinary(req.file, "facilities/documents");
            documentUrl = uploaded.url;
        } catch (uploadErr) {
            console.error("Facility document upload failed:", uploadErr);
        }
    }

    const payload = {
        ...req.body,
        ...(documentUrl ? { document_url: documentUrl } : {}),
    };

    const company = await facilityCompanyService.updateFacilityCompanyByOwner(req.params.id, req.user.id, payload);

    return res.status(200).json({
        success: true,
        message: "Facility management company updated successfully",
        data: company,
    });
};

const terminateFacilityCompany = async (req, res) => {
    const result = await facilityCompanyService.terminateFacilityCompanyByOwner(req.params.id, req.user.id);
    return res.status(200).json({
        success: true,
        message: result.message,
    });
};

const deleteFacilityCompany = async (req, res) => {
    const result = await facilityCompanyService.deleteFacilityCompanyByOwner(req.params.id, req.user.id);
    return res.status(200).json({
        success: true,
        message: result.message,
    });
};

const getAllFacilities = async (req, res) => {
    const result = await facilityCompanyService.getAllFacilities(req.query);

    return res.status(200).json({
        success: true,
        message: "Facility management companies retrieved successfully",
        data: result,
    });
};

const getMyCreatedFacilities = async (req, res) => {
    const result = await facilityCompanyService.getMyCreatedFacilities(req.user.id, req.query);

    return res.status(200).json({
        success: true,
        message: "Your created facility management companies retrieved successfully",
        data: result,
    });
};

const getFacilityById = async (req, res) => {
    const company = await facilityCompanyService.getFacilityById(req.params.id);

    return res.status(200).json({
        success: true,
        message: "Facility management company details retrieved successfully",
        data: company,
    });
};

const getFacilityProfile = async (req, res) => {
    const profile = await facilityCompanyService.getFacilityProfile(req.facility.id);

    return res.status(200).json({
        success: true,
        message: "Facility profile retrieved successfully",
        data: profile,
    });
};

const updateFacilityProfile = async (req, res) => {
    const updated = await facilityCompanyService.updateFacilityProfile(req.facility.id, req.body);

    return res.status(200).json({
        success: true,
        message: "Facility profile updated successfully",
        data: updated,
    });
};

const createTechnician = async (req, res) => {
    const result = await facilityCompanyService.createTechnicianByFacility(req.facility.id, req.body);

    return res.status(201).json({
        success: true,
        message: "Technician created successfully. Login credentials generated.",
        data: result.technician,
        credentials: result.credentials,
    });
};

const getFacilityTechnicians = async (req, res) => {
    const result = await facilityCompanyService.getFacilityTechnicians(req.facility.id, req.query);

    return res.status(200).json({
        success: true,
        message: "Technicians retrieved successfully",
        data: result,
    });
};

const updateTechnicianProfile = async (req, res) => {
    if (!req.file) {
        return res.status(400).json({
            message: "Please upload a file",
        });
    }

    const result = await facilityCompanyService.updateTechnicianProfile(
        req.user.id,
        req.file
    );

    return res.status(200).json({
        message: "Technician profile updated successfully",
        profile_image: result.url,
    });
};

module.exports = {
    facilityLogin,
    createFacilityCompany,
    updateFacilityCompany,
    terminateFacilityCompany,
    deleteFacilityCompany,
    getAllFacilities,
    getMyCreatedFacilities,
    getFacilityById,
    getFacilityProfile,
    updateFacilityProfile,
    createTechnician,
    getFacilityTechnicians,
    updateTechnicianProfile,
};
