const crmService = require("../services/crm_service");

const getCrmStages = async (req, res) => {
    const stages = await crmService.getStages(req.user.id);
    return res.status(200).json({
        success: true,
        message: "CRM stages retrieved successfully",
        data: stages,
    });
};

const createCrmStage = async (req, res) => {
    const stage = await crmService.createStage(req.user.id, req.body);
    return res.status(201).json({
        success: true,
        message: "CRM stage created successfully",
        data: stage,
    });
};

const deleteCrmStage = async (req, res) => {
    const result = await crmService.deleteStage(req.user.id, req.params.id);
    return res.status(200).json(result);
};

const getCrmLeads = async (req, res) => {
    const data = await crmService.getLeads(req.user.id, req.query);
    return res.status(200).json({
        success: true,
        message: "CRM leads retrieved successfully",
        data,
    });
};

const updateLeadStage = async (req, res) => {
    const lead = await crmService.updateLeadStage(req.user.id, req.params.id, req.body);
    return res.status(200).json({
        success: true,
        message: "Lead stage updated successfully",
        data: lead,
    });
};

const createCrmLead = async (req, res) => {
    const lead = await crmService.createLead(req.user.id, req.body);
    return res.status(201).json({
        success: true,
        message: "CRM lead created successfully",
        data: lead,
    });
};

const getCrmPayments = async (req, res) => {
    const payments = await crmService.getPayments(req.user.id);
    return res.status(200).json({
        success: true,
        message: "CRM payments retrieved successfully",
        data: payments,
    });
};

module.exports = {
    getCrmStages,
    createCrmStage,
    deleteCrmStage,
    getCrmLeads,
    updateLeadStage,
    createCrmLead,
    getCrmPayments,
};
