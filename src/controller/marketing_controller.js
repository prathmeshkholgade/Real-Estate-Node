const marketingService = require('../services/marketing_service');

const getPromotions = async (req, res) => {
  const promotions = await marketingService.getPromotions(req.user.id);
  return res.status(200).json({
    status: 200,
    success: true,
    data: promotions,
  });
};

const createPromotion = async (req, res) => {
  const promotion = await marketingService.createPromotion(req.body, req.user.id);
  return res.status(201).json({
    status: 201,
    success: true,
    message: 'Promotion request created successfully',
    data: promotion,
  });
};

const updatePromotionStatus = async (req, res) => {
  const promotion = await marketingService.updatePromotionStatus(req.params.id, req.body, req.user.id);
  return res.status(200).json({
    status: 200,
    success: true,
    message: 'Promotion updated successfully',
    data: promotion,
  });
};

const deletePromotion = async (req, res) => {
  const result = await marketingService.deletePromotion(req.params.id, req.user.id);
  return res.status(200).json({
    status: 200,
    success: true,
    message: result.message,
    data: result,
  });
};

module.exports = {
  getPromotions,
  createPromotion,
  updatePromotionStatus,
  deletePromotion,
};
