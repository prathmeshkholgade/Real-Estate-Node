const BaseRepository = require("./base_repository");
const { CompanySubscription } = require("../models");

class CompanySubscriptionRepository extends BaseRepository {
    constructor() {
        super(CompanySubscription)
    }
}

module.exports = new CompanySubscriptionRepository();