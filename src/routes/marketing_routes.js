const express = require('express');
const { verifyUser, verifyAgentOrDeveloper } = require('../middleware/middleware');
const { asyncWrap } = require('../utils/async_wrap');
const {
  getPromotions,
  createPromotion,
  updatePromotionStatus,
  deletePromotion,
} = require('../controller/marketing_controller');

const router = express.Router();

router.use(verifyUser, verifyAgentOrDeveloper);

router.get('/promotions', asyncWrap(getPromotions));
router.get('/', asyncWrap(getPromotions));
router.post('/promotions', asyncWrap(createPromotion));
router.post('/', asyncWrap(createPromotion));
router.patch('/promotions/:id/status', asyncWrap(updatePromotionStatus));
router.patch('/:id/status', asyncWrap(updatePromotionStatus));
router.put('/:id', asyncWrap(updatePromotionStatus));
router.delete('/promotions/:id', asyncWrap(deletePromotion));
router.delete('/:id', asyncWrap(deletePromotion));

module.exports = router;
