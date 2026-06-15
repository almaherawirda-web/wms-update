const mainURL = "warehouse/location-finished-goods";
const mainModule = "warehouse-location-finished-goods";
const mainTitle = "Warehouse Location Finished Goods";

const warehouseLocationFinishedGoodsRoutes = [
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
          import("@/views/warehouse-location-finished-goods/Index.vue"),
        meta: {
          pageTitle: `${mainTitle}`,
          tools: {},
        },
      },
    ],
  },
];

export default warehouseLocationFinishedGoodsRoutes;
