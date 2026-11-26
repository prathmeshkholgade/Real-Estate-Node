const subscriptionService = require("../services/subscription_service");

const getAllSubscription = async (req, res) => {
    const data = await subscriptionService.getAllSubscription();
    return res.json({
        statusCode: 200,
        message: "Subscription fetched successfully",
        data: data,
    });
};

const purchasedSubscription = async (req, res) => {
    const data = await subscriptionService.buySubscription(req.body, req.user.id);
    return res.status(201).json({
        statusCode: 201,
        ...data,
    });
};

const getCurrentSubscription = async (req, res) => {
    const data = await subscriptionService.getCurrentSubscription(req.user.id);
    return res.json({
        statusCode: 200,
        message: data
            ? "Current subscription fetched successfully"
            : "No active subscription found",
        data: data,
    });
};

const cancelSubscription = async (req, res) => {
    const data = await subscriptionService.cancelSubscription(req.user.id);
    return res.json({
        statusCode: 200,
        ...data,
    });
};

module.exports = {
    getAllSubscription,
    purchasedSubscription,
    getCurrentSubscription,
    cancelSubscription,
};
