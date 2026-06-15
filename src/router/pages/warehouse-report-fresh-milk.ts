const mainURL = "warehouse/report-fresh-milks";
const mainModule = "warehouse-report-fresh-milk";
const mainTitle = "Report Fresh Milk Tank";

const warehouseReportFreshMilkRoutes = [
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
        name: `${mainModule}-index`,
        component: () =>
          import("@/views/warehouse-report/fresh-milk/Index.vue"),
        meta: {
          pageTitle: `${mainTitle}`,
          tools: {},
        },
      },
      {
        path: `:uuid`,
        name: `${mainModule}-detail`,
        component: () =>
          import("@/views/warehouse-report/fresh-milk/Detail.vue"),
        meta: {
          pageTitle: `${mainTitle}`,
          tools: {
            back: {
              url: `/${mainURL}`,
              label: "Back",
            },
          },
        },
      },
    ],
  },
];

export default warehouseReportFreshMilkRoutes;
