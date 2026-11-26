const express = require("express");
const router = express.Router();
const { asyncWrap } = require("../utils/async_wrap");
const { verifyUser, verifyAgentOrDeveloper } = require("../middleware/middleware");
const {
    getCrmStages,
    createCrmStage,
    deleteCrmStage,
    getCrmLeads,
    updateLeadStage,
    createCrmLead,
    getCrmPayments,
} = require("../controller/crm_controller");

router.use(verifyUser, verifyAgentOrDeveloper);

router.get("/stages", asyncWrap(getCrmStages));
router.post("/stages", asyncWrap(createCrmStage));
router.delete("/stages/:id", asyncWrap(deleteCrmStage));

router.get("/leads", asyncWrap(getCrmLeads));
router.post("/leads", asyncWrap(createCrmLead));
router.patch("/leads/:id/stage", asyncWrap(updateLeadStage));

router.get("/payments", asyncWrap(getCrmPayments));

module.exports = router;
