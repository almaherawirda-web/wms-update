const mainURL = "prod";
const mainModule = "prod";
const mainTitle = "Production";

const prodGcsRoutes = [
  {
    path: `/${mainURL}`,
    name: `${mainModule}`,
    component: () => import("@/components/page-layouts/GeneralPageLayout.vue"),
    meta: {
      breadcrumbs: [`${mainTitle}`],
    },
    children: [
      {
        path: `production-area`,
        name: `${mainModule}-production-area`,
        component: () => import("@/views/prod/ProductionArea.vue"),
        meta: {
          pageTitle: `Production Area`,
        },
      },
      {
        path: `powder-production-area`,
        name: `${mainModule}-powder-production-area`,
        component: () => import("@/views/prod/PowderProductionArea.vue"),
        meta: {
          pageTitle: `Powder Production Area`,
        },
      },
      {
        path: `liquid-production-area`,
        name: `${mainModule}-liquid-production-area`,
        component: () => import("@/views/prod/LiquidProductionArea.vue"),
        meta: {
          pageTitle: `Liquid Production Area`,
        },
      },
      {
        path: `automatic-production-area`,
        name: `${mainModule}-automatic-production-area`,
        component: () => import("@/views/prod/AutomaticProductionArea.vue"),
        meta: {
          pageTitle: `Automatic Production Area`,
        },
      },
      {
        path: `packaging-area`,
        name: `${mainModule}-packaging-area`,
        component: () => import("@/views/prod/PackagingArea.vue"),
        meta: {
          pageTitle: `Packaging Area`,
        },
      },
      {
        path: `finished-goods-area`,
        name: `${mainModule}-finished-goods-area`,
        component: () => import("@/views/prod/FinishedGoodsArea.vue"),
        meta: {
          pageTitle: `Finished Goods Area`,
        },
      },
    ],
  },
];

export default prodGcsRoutes;
