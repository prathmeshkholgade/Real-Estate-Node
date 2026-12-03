const crmRepository = require("../repositories/crm_repository");
const propertyRepository = require("../repositories/property_repository");
const ExpressError = require("../utils/express_error");

class CrmService {
    async getStages(userId) {
        let stages = await crmRepository.getStages(userId);
        return stages;
    }

    async createStage(userId, data) {
        const { title, badge_text, color, badge_color } = data;

        if (!title || !title.trim()) {
            throw new ExpressError(400, "Stage title is required");
        }

        const existingStages = await crmRepository.getStages(userId);
        const maxOrder = existingStages.reduce((max, s) => Math.max(max, s.order_index || 0), 0);

        const slug = title
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, "_")
            .replace(/^_+|_+$/g, "") + `_${Date.now()}`;

        const newStage = await crmRepository.createStage({
            user_id: userId,
            slug,
            title: title.trim(),
            badge_text: badge_text ? badge_text.trim() : title.trim(),
            color: color || "#7c5cfc",
            badge_color: badge_color || "purple",
            order_index: maxOrder + 1,
            is_system: false,
        });

        return newStage;
    }

    async deleteStage(userId, stageId) {
        const stage = await crmRepository.findStageById(stageId);
        if (!stage) {
            throw new ExpressError(404, "Stage not found");
        }

        if (stage.is_system) {
            throw new ExpressError(400, "Default system stages cannot be deleted");
        }

        if (stage.user_id !== userId) {
            throw new ExpressError(403, "You are not authorized to delete this stage");
        }

        await crmRepository.deleteStage(stageId, userId);
        return { success: true, message: "Stage deleted successfully" };
    }

    async getLeads(userId, query = {}) {
        const ownedProperties = await propertyRepository.findAll({
            where: { user_id: userId },
            attributes: ["id"],
        });

        const propertyIds = ownedProperties.map((p) => p.id);

        if (propertyIds.length === 0) {
            return {
                leads: [],
                counts: {
                    total: 0,
                    new_lead: 0,
                    contacted: 0,
                    scheduled: 0,
                    approved: 0,
                    visited: 0,
                    deal_finalized: 0,
                    closed_rejected: 0,
                },
            };
        }

        const rawLeads = await crmRepository.getLeads(propertyIds, query);

        const leads = rawLeads.map((item) => {
            const lead = item.toJSON();

            const primaryMedia = lead.property?.media?.find((m) => m.is_primary) || lead.property?.media?.[0];
            const propertyImage = primaryMedia ? primaryMedia.file_url : null;

            return {
                id: lead.id,
                property_id: lead.property_id,
                user_id: lead.user_id,
                full_name: lead.full_name,
                email: lead.email,
                phone_number: lead.phone_number,
                preferred_date: lead.preferred_date,
                start_time: lead.start_time,
                end_time: lead.end_time,
                message: lead.message,
                status: lead.status,
                crm_stage: lead.crm_stage || "new_lead",
                deal_price: lead.deal_price,
                rejection_reason: lead.rejection_reason,
                notes: lead.notes,
                scheduled_date: lead.scheduled_date,
                scheduled_start_time: lead.scheduled_start_time,
                scheduled_end_time: lead.scheduled_end_time,
                createdAt: lead.createdAt,
                property: lead.property
                    ? {
                        id: lead.property.id,
                        title: lead.property.title,
                        price: lead.property.price,
                        property_type: lead.property.property_type,
                        listing_type: lead.property.listing_type,
                        address: lead.property.address,
                        city: lead.property.city,
                        locality: lead.property.locality,
                        image: propertyImage,
                    }
                    : null,
                buyer: lead.user
                    ? {
                        id: lead.user.id,
                        fullName: lead.user.fullName,
                        email: lead.user.email,
                        phone: lead.user.phone,
                    }
                    : null,
            };
        });

        const counts = {
            total: leads.length,
            new_lead: 0,
            contacted: 0,
            scheduled: 0,
            approved: 0,
            visited: 0,
            deal_finalized: 0,
            closed_rejected: 0,
        };

        leads.forEach((l) => {
            const stage = l.crm_stage || "new_lead";
            counts[stage] = (counts[stage] || 0) + 1;
        });

        return {
            leads,
            counts,
        };
    }


    async updateLeadStage(userId, leadId, updateData) {
        const lead = await crmRepository.findLeadById(leadId);

        if (!lead) {
            throw new ExpressError(404, "Lead / Site visit not found");
        }

        const {
            stage_id,
            deal_price,
            rejection_reason,
            notes,
            scheduled_date,
            scheduled_start_time,
            scheduled_end_time
        } = updateData;

        const updateFields = {};

        if (stage_id) {
            const crmStage = await crmRepository.findStageById(stage_id);

            if (!crmStage) {
                throw new ExpressError(404, "CRM stage not found");
            }

            const stage = crmStage.slug;

            updateFields.crm_stage_id = stage_id;

            if (stage === "approved_for_visit") {
                updateFields.status = "confirmed";
                updateFields.reviewed_by = userId;
                updateFields.reviewed_at = new Date();

                if (scheduled_date) updateFields.scheduled_date = scheduled_date;
                if (scheduled_start_time) updateFields.scheduled_start_time = scheduled_start_time;
                if (scheduled_end_time) updateFields.scheduled_end_time = scheduled_end_time;

            } else if (stage === "visited") {
                updateFields.status = "completed";

            } else if (stage === "closed_rejected") {
                updateFields.status = "rejected";

                if (rejection_reason) {
                    updateFields.rejection_reason = rejection_reason;
                }

            } else if (stage === "deal_finalized") {
                if (deal_price !== undefined) {
                    updateFields.deal_price = deal_price;
                }

            } else if ([
                "new_lead",
                "contacted",
                "site_visit_scheduled"
            ].includes(stage)) {

                if (["confirmed", "completed", "rejected"].includes(lead.status)) {
                    updateFields.status = "pending";
                }
            }
        }

        if (deal_price !== undefined) {
            updateFields.deal_price = deal_price;
        }

        if (rejection_reason !== undefined) {
            updateFields.rejection_reason = rejection_reason;
        }

        if (notes !== undefined) {
            updateFields.notes = notes;
        }

        await crmRepository.updateLead(lead, updateFields);

        return await crmRepository.findLeadById(leadId);
    }


    async createLead(userId, data) {
        const {
            property_id,
            full_name,
            email,
            phone_number,
            preferred_date,
            start_time,
            end_time,
            message,
            crm_stage,
        } = data;

        const property = await propertyRepository.findById(property_id);
        if (!property) {
            throw new ExpressError(404, "Property not found");
        }

        const todayStr = new Date().toISOString().split("T")[0];
        const visitDate = preferred_date || todayStr;


        const newLeadStage = await crmRepository.findBySlug("new_lead");

        if (!newLeadStage) {
            throw new ExpressError(500, "Default CRM stage not found");
        }

        const newLead = await crmRepository.createLead({
            property_id,
            user_id: userId,
            full_name: full_name.trim(),
            email: email.trim(),
            phone_number: phone_number.trim(),
            preferred_date: visitDate,
            start_time: start_time,
            end_time: end_time,
            message: message || null,
            status: "pending",
            crm_stage_id: newLeadStage.id
        });


        return await crmRepository.findLeadById(newLead.id);
    }


}

module.exports = new CrmService();





















