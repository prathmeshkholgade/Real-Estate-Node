const express = require("express");
const { verifyUser, verifyAgentOrDeveloper } = require("../middleware/middleware");
const validate = require("../middleware/validate");
const { asyncWrap } = require("../utils/async_wrap");
const upload = require("../middleware/upload");
const {
    getPropertyById,
    createPropertyBasicInfo,
    updatePropertyBasicInfo,
    upsertPropertyDetails,
    upsertPropertyConfiguration,
    addPropertyMedia,
    addPropertyDocuments,
    getAllProperties,
    getAllAmenities,
    deleteProperty,
} = require("../controller/property_controller");
const { getPropertyOwnership } = require("../controller/purchase_request_controller");
const {
    propertyIdParamSchema,
    createPropertyBasicInfoSchema,
    updatePropertyBasicInfoSchema,
    propertyDetailSchema,
    propertyConfigurationSchema,
    propertyMediaSchema,
    propertyDocumentSchema,
} = require("../utils/validation");
const router = express.Router();

router.get(
    "/amenities",
    asyncWrap(getAllAmenities)
);

router.get(
    "/",
    verifyUser,
    asyncWrap(getAllProperties)
);

router.get(
    "/:id",
    verifyUser,
    validate(propertyIdParamSchema, "params"),
    asyncWrap(getPropertyById)
);


router.post(
    "/",
    verifyUser,
    verifyAgentOrDeveloper,
    validate(createPropertyBasicInfoSchema, "body"),
    asyncWrap(createPropertyBasicInfo)
);

router.patch(
    "/:id",
    verifyUser,
    verifyAgentOrDeveloper,
    validate(propertyIdParamSchema, "params"),
    validate(updatePropertyBasicInfoSchema, "body"),
    asyncWrap(updatePropertyBasicInfo)
);



router.patch(
    "/:id/details",
    verifyUser,
    verifyAgentOrDeveloper,
    validate(propertyIdParamSchema, "params"),
    validate(propertyDetailSchema, "body"),
    asyncWrap(upsertPropertyDetails)
);



router.patch(
    "/:id/configuration",
    verifyUser,
    verifyAgentOrDeveloper,
    validate(propertyIdParamSchema, "params"),
    validate(propertyConfigurationSchema, "body"),
    asyncWrap(upsertPropertyConfiguration)
);



router.post(
    "/:id/media",
    verifyUser,
    verifyAgentOrDeveloper,
    validate(propertyIdParamSchema, "params"),
    upload.fields([
        { name: "images", maxCount: 8 },
        { name: "videos", maxCount: 2 },
    ]),
    asyncWrap(addPropertyMedia)
);


router.post(
    "/:id/documents",
    verifyUser,
    verifyAgentOrDeveloper,
    validate(propertyIdParamSchema, "params"),
    upload.fields([
        { name: "documents", maxCount: 5 },
    ]),
    asyncWrap(addPropertyDocuments)
);

router.delete(
    "/:id",
    verifyUser,
    verifyAgentOrDeveloper,
    validate(propertyIdParamSchema, "params"),
    asyncWrap(deleteProperty)
);

router.get(
    "/:id/ownership",
    verifyUser,
    validate(propertyIdParamSchema, "params"),
    asyncWrap(getPropertyOwnership)
);

module.exports = router;




