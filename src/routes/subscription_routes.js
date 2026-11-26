const express = require("express");
const { verifyAgentOrDeveloper, verifyUser } = require("../middleware/middleware");
const { asyncWrap } = require("../utils/async_wrap");
const {
    getAllSubscription,
    purchasedSubscription,
    getCurrentSubscription,
    cancelSubscription,
} = require("../controller/subsciption_controller");

const router = express.Router();


router.use(verifyUser, verifyAgentOrDeveloper);

router.get("/", asyncWrap(getAllSubscription));
router.get("/all", asyncWrap(getAllSubscription));
router.get("/current", asyncWrap(getCurrentSubscription));
router.get("/current-subscription", asyncWrap(getCurrentSubscription));
router.get("/getcurrentsubs", asyncWrap(getCurrentSubscription));
router.post("/buy", asyncWrap(purchasedSubscription));
router.post("/cancel", asyncWrap(cancelSubscription));

module.exports = router;
