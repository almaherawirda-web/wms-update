const mainURL = "production-orders";
const mainModule = "production-order";
const mainTitle = "Production";

const productionOrderRoutes = [
  {
    path: `/${mainURL}`,
    name: `${mainModule}`,
    component: () => import("@/components/page-layouts/GeneralPageLayout.vue"),
    meta: {
      breadcrumbs: [`${mainTitle}`],
    },
    children: [
      {
        path: `number`,
        name: `${mainModule}-number`,
        component: () => import("@/views/production-number/Index.vue"),
        meta: {
          pageTitle: `Production Number`,
        },
      },
      {
        path: `number/:uuid`,
        name: `${mainModule}-number-detail`,
        component: () => import("@/views/production-number/Detail.vue"),
        meta: {
          pageTitle: `Production Number`,
        },
      },
      {
        path: `list`,
        name: `${mainModule}-index`,
        component: () => import("@/views/production-order/Index.vue"),
        meta: {
          pageTitle: `${mainTitle} - Material Request`,
          tools: {},
        },
      },
      {
        path: `:uuid`,
        name: `${mainModule}-detail`,
        component: () => import("@/views/production-order/Detail.vue"),
        meta: {
          pageTitle: `Detail ${mainTitle} - Material Request`,
          tools: {
            back: {
              url: `/${mainURL}/list`,
              label: "Back",
            },
          },
        },
      },
      {
        path: `add`,
        name: `${mainModule}-add`,
        component: () => import(`@/views/production-order/Add.vue`),
        meta: {
          pageTitle: `Create ${mainTitle}`,
        },
      },
    ],
  },
];

export default productionOrderRoutes;
