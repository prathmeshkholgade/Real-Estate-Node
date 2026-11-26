
'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();

    await queryInterface.bulkInsert('SubscriptionPlans', [
      {
        name: 'Basic',
        monthlyPrice: 49,
        annualPrice: null,
        propertyListingLimit: 6,
        crmEnabled: false,
        marketingEnabled: false,
        facilityManagementEnabled: false,
        isActive: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        name: 'Premium',
        monthlyPrice: 99,
        annualPrice: null,
        propertyListingLimit: 20,
        crmEnabled: true,
        marketingEnabled: true,
        facilityManagementEnabled: false,
        isActive: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        name: 'Pro',
        monthlyPrice: 149,
        annualPrice: null,
        propertyListingLimit: 50,
        crmEnabled: true,
        marketingEnabled: true,
        facilityManagementEnabled: true,
        isActive: true,
        createdAt: now,
        updatedAt: now,
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('SubscriptionPlans', {
      name: ['Basic', 'Premium', 'Pro'],
    });
  },
};
