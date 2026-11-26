'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class SubscriptionPayment extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      SubscriptionPayment.belongsTo(models.CompanySubscription, {
        foreignKey: "companySubscriptionId",
        as: "subscription"
      });
      // define association here
    }
  }
  SubscriptionPayment.init({
    companySubscriptionId: DataTypes.INTEGER,
    amount: DataTypes.DECIMAL,
    currency: DataTypes.STRING,
    paymentMethod: DataTypes.STRING,
    transactionId: DataTypes.STRING,
    paymentStatus: {
      type: DataTypes.ENUM(
        "pending",
        "successful",
        "failed",
        "refunded"
      ),
      defaultValue: "pending",
      allowNull: false
    },
    paymentDate: DataTypes.DATE
  }, {
    sequelize,
    modelName: 'SubscriptionPayment',
  });
  return SubscriptionPayment;
};