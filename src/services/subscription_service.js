const subscriptionRepository = require("../repositories/subsciption_repository");
const companySubscriptionRepository = require("../repositories/company_subscription_repository");
const subscriptionPaymentRepository = require("../repositories/subscription_payment_repository");
const { CompanySubscription, SubscriptionPlan, SubscriptionPayment } = require("../models");
const ExpressError = require("../utils/express_error");

class SubscriptionService {
    async getAllSubscription() {
        const response = await subscriptionRepository.findAll({
            where: { isActive: true },
            order: [["monthlyPrice", "ASC"]],
        });
        return response;
    }

    async buySubscription(data, companyId) {
        if (!companyId) {
            throw new ExpressError(401, "Authentication required");
        }

        const planId = Number(data.planId);
        if (!data.planId || isNaN(planId)) {
            throw new ExpressError(400, "Valid plan ID is required");
        }

        const plan = await subscriptionRepository.findById(planId);
        if (!plan) {
            throw new ExpressError(404, "Plan not found");
        }

        const rawCycle = (data.billingCycle || "monthly").toLowerCase();
        const isYearly = rawCycle === "yearly" || rawCycle === "annual";
        const billingCycle = isYearly ? "yearly" : "monthly";

        const existingActiveSubscription = await companySubscriptionRepository.findOne(
            {
                companyId,
                status: ["active", "Active"],
            },
            {
                include: [{ model: SubscriptionPlan, as: "plan" }],
                order: [["createdAt", "DESC"]],
            }
        );


        if (
            existingActiveSubscription &&
            existingActiveSubscription.planId === plan.id &&
            existingActiveSubscription.billingCycle === billingCycle
        ) {
            throw new ExpressError(
                400,
                `You already have an active subscription for the ${plan.name} plan (${billingCycle})`
            );
        }

        let amount = isYearly ? Number(plan.annualPrice) : Number(plan.monthlyPrice);
        if (isYearly && (!amount || isNaN(amount) || amount <= 0)) {
            amount = Number(plan.monthlyPrice) * 12;
        }

        if (!amount || amount <= 0 || isNaN(amount)) {
            throw new ExpressError(400, "Invalid billing cycle or amount");
        }

        const startDate = new Date();
        const endDate = new Date(startDate);

        if (isYearly) {
            endDate.setFullYear(endDate.getFullYear() + 1);
        } else {
            endDate.setMonth(endDate.getMonth() + 1);
        }

        if (existingActiveSubscription) {
            await CompanySubscription.update(
                {
                    status: "cancelled",
                    cancelledAt: new Date(),
                    autoRenew: false,
                },
                {
                    where: {
                        companyId,
                        status: ["active", "Active"],
                    },
                }
            );
        }

        const companySubscription = await companySubscriptionRepository.create({
            companyId,
            planId: plan.id,
            billingCycle,
            status: "active",
            startDate,
            endDate,
            autoRenew: data.autoRenew !== undefined ? Boolean(data.autoRenew) : true,
        });

        const payment = await subscriptionPaymentRepository.create({
            companySubscriptionId: companySubscription.id,
            amount,
            currency: data.currency || "INR",
            paymentMethod: data.paymentMethod || "stripe",
            transactionId:
                data.transactionId ||
                `txn_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`,
            paymentStatus: "successful",
            paymentDate: new Date(),
        });

        const subscriptionDetails = await companySubscriptionRepository.findOne(
            { id: companySubscription.id },
            {
                include: [
                    { model: SubscriptionPlan, as: "plan" },
                    { model: SubscriptionPayment, as: "payments" },
                ],
            }
        );

        const responseMessage = existingActiveSubscription
            ? `Subscription switched to ${plan.name}. Previous ${existingActiveSubscription.plan?.name || "subscription"} was cancelled.`
            : "Subscription purchased successfully";

        return {
            message: responseMessage,
            previousSubscriptionCancelled: existingActiveSubscription
                ? {
                    id: existingActiveSubscription.id,
                    planName: existingActiveSubscription.plan?.name || "Previous Plan",
                    status: "cancelled",
                    cancelledAt: new Date(),
                }
                : null,
            subscription: subscriptionDetails || companySubscription,
            payment,
        };
    }

    async getCurrentSubscription(companyId) {
        if (!companyId) {
            throw new ExpressError(401, "Authentication required");
        }

        const subscription = await companySubscriptionRepository.findOne(
            {
                companyId,
                status: ["active", "Active"],
            },
            {
                include: [
                    {
                        model: SubscriptionPlan,
                        as: "plan",
                    },
                    {
                        model: SubscriptionPayment,
                        as: "payments",
                    },
                ],
                order: [["createdAt", "DESC"]],
            }
        );

        if (!subscription) {
            return null;
        }

        if (
            subscription.endDate &&
            new Date(subscription.endDate) < new Date()
        ) {
            await subscription.update({ status: "expired" });
            return null;
        }

        return subscription;
    }

    async cancelSubscription(companyId) {
        if (!companyId) {
            throw new ExpressError(401, "Authentication required");
        }

        const subscription = await companySubscriptionRepository.findOne(
            {
                companyId,
                status: ["active", "Active"],
            },
            {
                include: [{ model: SubscriptionPlan, as: "plan" }],
            }
        );

        if (!subscription) {
            throw new ExpressError(404, "No active subscription found to cancel");
        }

        await subscription.update({
            status: "cancelled",
            cancelledAt: new Date(),
            autoRenew: false,
        });

        return {
            message: "Subscription cancelled successfully",
            subscription,
        };
    }
}

module.exports = new SubscriptionService();
