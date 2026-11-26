const BaseRepository = require("./base_repository");
const { SubscriptionPlan, CompanySubscription } = require("../models")
class SubscriptionRepository extends BaseRepository {
    constructor() {
        super(SubscriptionPlan)
    }

  

}

module.exports = new SubscriptionRepository();



















