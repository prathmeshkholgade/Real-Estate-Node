const { MarketingPromotion, Property } = require('../models');

const getPromotions = async (userId) => {
  let promotions = await MarketingPromotion.findAll({
    where: { user_id: userId },
    order: [['createdAt', 'DESC']],
    include: [
      {
        model: Property,
        as: 'property',
        attributes: ['id', 'title', 'price', 'address', 'city', 'state'],
      },
    ],
  });

  if (!promotions || promotions.length === 0) {
    const defaults = [
      {
        user_id: userId,
        property_name: 'Skyline Tower',
        platform: 'Instagram',
        promotion_status: 'Posted',
        date_of_posting: '22 July 2025',
        platform_posted_on: '24 July 2025',
        notes: 'High engagement campaign on Instagram reels and carousel.',
      },
      {
        user_id: userId,
        property_name: 'Skyline Tower',
        platform: 'Facebook',
        promotion_status: 'Not Promoted',
        date_of_posting: '22 July 2025',
        platform_posted_on: '-',
        notes: 'Pending creative assets approval.',
      },
      {
        user_id: userId,
        property_name: 'Skyline Tower',
        platform: 'youtube',
        promotion_status: 'In Progress',
        date_of_posting: '22 July 2025',
        platform_posted_on: '-',
        notes: 'Video walkthrough reel in editing.',
      },
    ];

    await MarketingPromotion.bulkCreate(defaults);
    promotions = await MarketingPromotion.findAll({
      where: { user_id: userId },
      order: [['createdAt', 'DESC']],
    });
  }

  return promotions;
};

const createPromotion = async (data, userId) => {
  const {
    property_id,
    property_name,
    platform,
    promotion_status = 'In Progress',
    date_of_posting,
    platform_posted_on = '-',
    notes,
  } = data;

  if (!property_name || !platform) {
    throw new Error('Property name and Platform are required');
  }

  const todayFormatted = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const promotion = await MarketingPromotion.create({
    user_id: userId,
    property_id: property_id || null,
    property_name,
    platform,
    promotion_status,
    date_of_posting: date_of_posting || todayFormatted,
    platform_posted_on: promotion_status === 'Posted' && platform_posted_on === '-' ? todayFormatted : platform_posted_on,
    notes: notes || null,
  });

  return promotion;
};

const updatePromotionStatus = async (id, data, userId) => {
  const promotion = await MarketingPromotion.findOne({
    where: { id, user_id: userId },
  });

  if (!promotion) {
    throw new Error('Promotion not found');
  }

  const { promotion_status, platform_posted_on, notes } = data;

  const todayFormatted = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const updates = {};
  if (promotion_status) {
    updates.promotion_status = promotion_status;
    if (promotion_status === 'Posted' && (!promotion.platform_posted_on || promotion.platform_posted_on === '-')) {
      updates.platform_posted_on = platform_posted_on || todayFormatted;
    } else if (promotion_status !== 'Posted') {
      updates.platform_posted_on = '-';
    }
  }

  if (platform_posted_on !== undefined) {
    updates.platform_posted_on = platform_posted_on;
  }
  if (notes !== undefined) {
    updates.notes = notes;
  }

  await promotion.update(updates);
  return promotion;
};

const deletePromotion = async (id, userId) => {
  const promotion = await MarketingPromotion.findOne({
    where: { id, user_id: userId },
  });

  if (!promotion) {
    throw new Error('Promotion not found');
  }

  await promotion.destroy();
  return { message: 'Promotion deleted successfully' };
};

module.exports = {
  getPromotions,
  createPromotion,
  updatePromotionStatus,
  deletePromotion,
};
