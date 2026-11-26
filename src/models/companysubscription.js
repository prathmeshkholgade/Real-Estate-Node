'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class CompanySubscription extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {

      CompanySubscription.belongsTo(models.User, {
        foreignKey: "companyId",
        as: "company"
      });

      CompanySubscription.belongsTo(models.SubscriptionPlan, {
        foreignKey: 'planId',
        as: 'plan'
      });

      CompanySubscription.hasMany(models.SubscriptionPayment, {
        foreignKey: "companySubscriptionId",
        as: "payments"
      });
      // define association here
    }
  }
  CompanySubscription.init({
    companyId: {
      type: DataTypes.INTEGER,
      references: {
        model: "Users",
        key: "id"
      }

    },
    planId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'SubscriptionPlans',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'RESTRICT'

    },
    billingCycle: DataTypes.STRING,
    status: DataTypes.STRING,
    startDate: DataTypes.DATE,
    endDate: DataTypes.DATE,
    autoRenew: DataTypes.BOOLEAN,
    cancelledAt: DataTypes.DATE
  }, {
    sequelize,
    modelName: 'CompanySubscription',
  });
  return CompanySubscription;
};