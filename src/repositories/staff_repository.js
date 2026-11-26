const { Staff } = require("../models");
const BaseRepository = require("./base_repository");

class StaffRepository extends BaseRepository {
    constructor() {
        super(Staff);
    }

    async findByEmail(email, options = {}) {
        return this.model.findOne({
            where: { email },
            ...options,
        });
    }

    async findByCompanyId(companyId, options = {}) {
        return this.model.findAll({
            where: { companyId },
            order: [["createdAt", "DESC"]],
            ...options,
        });
    }

    async findByIdAndCompanyId(id, companyId, options = {}) {
        return this.model.findOne({
            where: { id, companyId },
            ...options,
        });
    }
}

module.exports = new StaffRepository();







