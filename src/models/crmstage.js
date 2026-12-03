'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class CrmStage extends Model {
    static associate(models) {
      CrmStage.belongsTo(models.User, {
        foreignKey: 'user_id',
        as: 'user',
      });
      CrmStage.hasMany(models.PropertySiteVisit, {
        foreignKey: "crm_stage_id",
        as: "siteVisits",
      });
    }
  }

  CrmStage.init({
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    slug: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    badge_text: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    color: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    badge_color: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    order_index: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    is_system: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  }, {
    sequelize,
    modelName: 'CrmStage',
    tableName: 'CrmStages',
  });

  return CrmStage;
};
