'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('SubscriptionPlans', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      name: {
        type: Sequelize.STRING
      },
      monthlyPrice: {
        type: Sequelize.DECIMAL
      },
      annualPrice: {
        type: Sequelize.DECIMAL
      },
      propertyListingLimit: {
        type: Sequelize.INTEGER
      },
      crmEnabled: {
        type: Sequelize.BOOLEAN
      },
      marketingEnabled: {
        type: Sequelize.BOOLEAN
      },
      facilityManagementEnabled: {
        type: Sequelize.BOOLEAN
      },
      isActive: {
        type: Sequelize.BOOLEAN
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('SubscriptionPlans');
  }
};