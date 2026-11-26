'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class MarketingPromotion extends Model {
    static associate(models) {
      MarketingPromotion.belongsTo(models.User, {
        foreignKey: 'user_id',
        as: 'user',
      });
      MarketingPromotion.belongsTo(models.Property, {
        foreignKey: 'property_id',
        as: 'property',
      });
    }
  }

  MarketingPromotion.init(
    {
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      property_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      property_name: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      platform: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      promotion_status: {
        type: DataTypes.STRING(50),
        allowNull: false,
        defaultValue: 'In Progress',
      },
      date_of_posting: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      platform_posted_on: {
        type: DataTypes.STRING(100),
        allowNull: true,
        defaultValue: '-',
      },
      notes: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'MarketingPromotion',
      tableName: 'MarketingPromotions',
      timestamps: true,
    }
  );

  return MarketingPromotion;
};
