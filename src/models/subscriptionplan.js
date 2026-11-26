'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class SubscriptionPlan extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      SubscriptionPlan.hasMany(models.CompanySubscription, {
        foreignKey: 'planId',
        as: 'subscriptions'
      });
      // define association here
    }
  }
  SubscriptionPlan.init({
    name: DataTypes.STRING,
    monthlyPrice: DataTypes.DECIMAL,
    annualPrice: DataTypes.DECIMAL,
    propertyListingLimit: DataTypes.INTEGER,
    crmEnabled: DataTypes.BOOLEAN,
    marketingEnabled: DataTypes.BOOLEAN,
    facilityManagementEnabled: DataTypes.BOOLEAN,
    isActive: DataTypes.BOOLEAN
  }, {
    sequelize,
    modelName: 'SubscriptionPlan',
  });
  return SubscriptionPlan;
};