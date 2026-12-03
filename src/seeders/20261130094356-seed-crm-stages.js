


module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();
    const stages = [
      {
        slug: "new_lead",
        title: "New Lead",
        badge_text: "New",
        color: "#00CFE8",
        badge_color: "#E0FAFF",
      },
      {
        slug: "contacted",
        title: "Contacted",
        badge_text: "Contact",
        color: "#FF9F43",
        badge_color: "#FFF0DC",
      },
      {
        slug: "site_visit_scheduled",
        title: "Site Visit Scheduled",
        badge_text: "Pending",
        color: "#FFC107",
        badge_color: "#FFF8D6",
      },
      {
        slug: "approved_for_visit",
        title: "Approved for Visit",
        badge_text: "Confirmed",
        color: "#28C76F",
        badge_color: "#E2F8EB",
      },
      {
        slug: "visited",
        title: "Visited",
        badge_text: "Complete",
        color: "#28C76F",
        badge_color: "#E2F8EB",
      },
      {
        slug: "deal_finalized",
        title: "Deal Finalized",
        badge_text: "Success",
        color: "#7367F0",
        badge_color: "#EAE8FD",
      },
      {
        slug: "closed_rejected",
        title: "Closed / Rejected",
        badge_text: "Cancel",
        color: "#EA5455",
        badge_color: "#FCE4E4",
      },
    ];



    await queryInterface.bulkInsert(
      "crmstages",
      stages.map((stage, index) => ({
        user_id: null,
        ...stage,
        order_index: index + 1,
        is_system: true,
        createdAt: now,
        updatedAt: now,
      }))
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("crmstages", {
      slug: [
        "new-lead",
        "contacted",
        "site-visit-scheduled",
        "approved-for-visit",
        "visited",
        "deal-finalized",
        "closed-rejected",
      ],
    });
  },
};
