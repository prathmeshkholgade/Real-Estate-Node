const { Op, Sequelize } = require("sequelize");
const { PropertySiteVisit, Property, User, PropertyMedia, CrmStage, PropertyPurchaseRequest } = require("../models");

class CrmRepository {
    async getStages(userId = null) {
        const where = {
            [Op.or]: [
                { is_system: true },
                ...(userId ? [{ user_id: userId }] : []),
            ],
        };

        return await CrmStage.findAll({
            where,
            order: [
                ["order_index", "ASC"],
                ["id", "ASC"],
            ],
        });
    }

    async createStage(data) {
        return await CrmStage.create(data);
    }

    async findStageById(id) {
        return await CrmStage.findByPk(id);
    }

    async deleteStage(id, userId) {
        return await CrmStage.destroy({
            where: {
                id,
                user_id: userId,
                is_system: false,
            },
        });
    }

    async getLeads(propertyIds, options = {}) {
        const { search, stage, status, sortBy } = options;

        const where = {};
        if (propertyIds && propertyIds.length > 0) {
            where.property_id = { [Op.in]: propertyIds };
        }

        if (stage && stage !== "all") {
            where.crm_stage = stage;
        }

        if (status && status !== "all") {
            where.status = status;
        }

        if (search && search.trim()) {
            const query = `%${search.trim()}%`;
            where[Op.or] = [
                { full_name: { [Op.like]: query } },
                { email: { [Op.like]: query } },
                { phone_number: { [Op.like]: query } },
                Sequelize.literal(`\`property\`.\`title\` LIKE ${Sequelize.escape(query)}`),
            ];
        }

        let order = [["createdAt", "DESC"]];
        if (sortBy === "date_asc") {
            order = [
                ["preferred_date", "ASC"],
                ["start_time", "ASC"],
            ];
        } else if (sortBy === "date_desc") {
            order = [
                ["preferred_date", "DESC"],
                ["start_time", "DESC"],
            ];
        } else if (sortBy === "name_asc") {
            order = [["full_name", "ASC"]];
        } else if (sortBy === "name_desc") {
            order = [["full_name", "DESC"]];
        }

        return await PropertySiteVisit.findAll({
            where,
            include: [
                {
                    model: Property,
                    as: "property",
                    attributes: [
                        "id",
                        "title",
                        "property_type",
                        "listing_type",
                        "price",
                        "address",
                        "city",
                        "locality",
                        "status",
                        "user_id",
                    ],
                    include: [
                        {
                            model: PropertyMedia,
                            as: "media",
                            attributes: ["id", "file_url", "media_type", "is_primary"],
                            required: false,
                        },
                    ],
                },
                {
                    model: User,
                    as: "user",
                    attributes: ["id", "fullName", "email", "phone"],
                    required: false,
                },
            ],
            order,
        });
    }

    async findLeadById(id) {
        return await PropertySiteVisit.findByPk(id, {
            include: [
                {
                    model: Property,
                    as: "property",
                    attributes: [
                        "id",
                        "title",
                        "property_type",
                        "listing_type",
                        "price",
                        "address",
                        "city",
                        "status",
                        "user_id",
                    ],
                },
                {
                    model: User,
                    as: "user",
                    attributes: ["id", "fullName", "email", "phone"],
                },
            ],
        });
    }

    async updateLead(lead, data) {
        return await lead.update(data);
    }

    async createLead(data) {
        return await PropertySiteVisit.create(data);
    }

    async getPayments(propertyIds) {
        const where = {};
        if (propertyIds && propertyIds.length > 0) {
            where.property_id = { [Op.in]: propertyIds };
        }

        return await PropertyPurchaseRequest.findAll({
            where,
            include: [
                {
                    model: Property,
                    as: "property",
                    attributes: ["id", "title", "price", "property_type"],
                },
                {
                    model: User,
                    as: "buyer",
                    attributes: ["id", "fullName", "email", "phone"],
                },
            ],
            order: [["createdAt", "DESC"]],
        });
    }
}

module.exports = new CrmRepository();
