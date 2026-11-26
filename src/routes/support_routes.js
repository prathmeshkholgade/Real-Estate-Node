const express = require("express");
const router = express.Router();
const { asyncWrap } = require("../utils/async_wrap");
const { verifyUser } = require("../middleware/middleware");
const upload = require("../middleware/upload");
const {
    createSupportTicket,
    getMySupportTickets,
    getSupportTicketById,
} = require("../controller/support_controller");


router.use(verifyUser);

router.get("/tickets", asyncWrap(getMySupportTickets));
router.get("/my-tickets", asyncWrap(getMySupportTickets));
router.get("/tickets/:id", asyncWrap(getSupportTicketById));
router.post("/tickets", upload.single("attachment"), asyncWrap(createSupportTicket));

module.exports = router;
