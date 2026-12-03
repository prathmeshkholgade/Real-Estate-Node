
'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('CrmStages', {
            id: {
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
                type: Sequelize.INTEGER,
            },

            user_id: {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: 'Users',
                    key: 'id',
                },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE',
            },

            slug: {
                type: Sequelize.STRING(50),
                allowNull: false,
            },

            title: {
                type: Sequelize.STRING(100),
                allowNull: false,
            },

            badge_text: {
                type: Sequelize.STRING(50),
                allowNull: false,
            },

            color: {
                type: Sequelize.STRING(50),
                allowNull: false,
            },

            badge_color: {
                type: Sequelize.STRING(50),
                allowNull: true,
            },

            order_index: {
                type: Sequelize.INTEGER,
                allowNull: false,
                defaultValue: 0,
            },

            is_system: {
                type: Sequelize.BOOLEAN,
                allowNull: false,
                defaultValue: false,
            },

            createdAt: {
                allowNull: false,
                type: Sequelize.DATE,
            },

            updatedAt: {
                allowNull: false,
                type: Sequelize.DATE,
            },
        });


    },

    async down(queryInterface) {
        await queryInterface.dropTable('CrmStages');
    },
};
