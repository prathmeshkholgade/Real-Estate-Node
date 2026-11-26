const BaseRepository = require("./base_repository");
const { SubscriptionPayment } = require("../models")
class SubscriptionPaymentRepository extends BaseRepository {
    constructor() {
        super(SubscriptionPayment)
    }
}

module.exports = new SubscriptionPaymentRepository();