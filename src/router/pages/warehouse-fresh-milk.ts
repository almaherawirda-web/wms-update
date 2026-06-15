const mainURL = "warehouse/fresh-milks";
const mainModule = "warehouse-fresh-milk";
const mainTitle = "Warehouse Fresh Milk";

const warehouseFreshMilkRoutes = [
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
        component: () => import("@/views/warehouse-fresh-milk/Index.vue"),
        meta: {
          pageTitle: `${mainTitle}`,
          tools: {},
        },
      },
    ],
  },
];

export default warehouseFreshMilkRoutes;
