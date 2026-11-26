const express = require("express");
const { verifyAgentOrDeveloper, verifyUser } = require("../middleware/middleware");
const { asyncWrap } = require("../utils/async_wrap");
const {
    createEmployee,
    getAllStaff,
    getStaffById,
    updateStaff,
    toggleStaffStatus,
    deleteStaff,
} = require("../controller/staff_controller");

const router = express.Router();

router.use(verifyUser, verifyAgentOrDeveloper);

router.post("/create-staff", asyncWrap(createEmployee));
router.post("/add", asyncWrap(createEmployee));
router.post("/", asyncWrap(createEmployee));
router.get("/", asyncWrap(getAllStaff));
router.get("/all", asyncWrap(getAllStaff));
router.get("/:id", asyncWrap(getStaffById));
router.put("/:id", asyncWrap(updateStaff));
router.patch("/:id", asyncWrap(updateStaff));
router.patch("/:id/status", asyncWrap(toggleStaffStatus));
router.delete("/:id", asyncWrap(deleteStaff));

module.exports = router;
