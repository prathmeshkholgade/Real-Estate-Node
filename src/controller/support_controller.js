const { SupportTicket } = require("../models");
const uploadToCloudinary = require("../utils/upload_to_cloudinary");


const createSupportTicket = async (req, res) => {
    const { category, subject, description, priority } = req.body;

    if (!category || !category.trim()) {
        return res.status(400).json({ success: false, message: "Issue category is required" });
    }
    if (!subject || !subject.trim()) {
        return res.status(400).json({ success: false, message: "Subject is required" });
    }
    if (!description || !description.trim()) {
        return res.status(400).json({ success: false, message: "Description is required" });
    }

    let attachmentUrl = null;
    if (req.file) {
        try {
            const uploaded = await uploadToCloudinary(req.file, "support/attachments");
            attachmentUrl = uploaded.url;
        } catch (uploadErr) {
            console.error("Attachment upload to Cloudinary failed:", uploadErr);
        }
    }


    let ticketNumber;
    let exists = true;
    while (exists) {
        const randNum = Math.floor(10000 + Math.random() * 90000);
        ticketNumber = `#SPT-${randNum}`;
        const found = await SupportTicket.findOne({ where: { ticket_number: ticketNumber } });
        if (!found) exists = false;
    }

    const ticket = await SupportTicket.create({
        ticket_number: ticketNumber,
        user_id: req.user.id,
        category: category.trim(),
        subject: subject.trim(),
        description: description.trim(),
        attachment_url: attachmentUrl,
        status: "In Review",
        priority: priority || "Medium",
    });

    return res.status(201).json({
        success: true,
        message: "Support ticket submitted successfully",
        ticket,
    });
};

const getMySupportTickets = async (req, res) => {
    const tickets = await SupportTicket.findAll({
        where: { user_id: req.user.id },
        order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({
        success: true,
        tickets,
    });
};

const getSupportTicketById = async (req, res) => {
    const { id } = req.params;
    const ticket = await SupportTicket.findOne({
        where: { id, user_id: req.user.id },
    });

    if (!ticket) {
        return res.status(404).json({ success: false, message: "Support ticket not found" });
    }

    return res.status(200).json({
        success: true,
        ticket,
    });
};

module.exports = {
    createSupportTicket,
    getMySupportTickets,
    getSupportTicketById,
};
