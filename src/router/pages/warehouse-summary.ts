const mainURL = "warehouse/summary";
const mainModule = "warehouse-summary";
const mainTitle = "Warehouse Summary";

const warehouseSummaryRoutes = [
  {
    path: `/${mainURL}`,
    name: `${mainModule}`,
    component: () => import("@/components/page-layouts/GeneralPageLayout.vue"),
    meta: {
      breadcrumbs: [`${mainTitle}`],
    },
    children: [
      {
        path: ``,
        name: `${mainModule}-summary`,
        component: () => import("@/views/warehouse/Summary.vue"),
        meta: {
          pageTitle: `${mainTitle}`,
          tools: {},
        },
      },
    ],
  },
];

export default warehouseSummaryRoutes;
