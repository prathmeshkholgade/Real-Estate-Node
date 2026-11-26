'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Staff extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Staff.belongsTo(models.User, {
        foreignKey: "companyId",
        as: "company"
      });
    }
  }
  Staff.init({
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    phoneNumber: DataTypes.STRING(20),
    role: DataTypes.STRING,
    status: {
      type: DataTypes.STRING(50),
      defaultValue: 'Active',
      allowNull: false,
    },
    permission: DataTypes.JSON,
    companyId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Users',
        key: 'id'
      }
    },
  }, {
    sequelize,
    modelName: 'Staff',
    tableName: 'staffs',
  });
  return Staff;
};