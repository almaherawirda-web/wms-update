const mainURL = "palletizer-operation";
const mainModule = "palletizer-operation";
const mainTitle = "Palletizer Operation";

const palletizerOperationRoutes = [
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
        component: () => import("@/views/palletizer-operation/Dashboard.vue"),
        meta: {
          pageTitle: `Pallet In`,
        },
      },
      {
        path: `scan`,
        name: `${mainModule}-scan`,
        component: () => import("@/views/palletizer-operation/Scan.vue"),
        meta: {
          pageTitle: `Scan Pallet`,
          tools: {
            back: {
              url: `/${mainURL}`,
              label: "Back",
            },
          },
        },
      },
      {
        path: `add`,
        name: `${mainModule}-add`,
        component: () => import("@/views/palletizer-operation/Add.vue"),
        meta: {
          pageTitle: `Add Pallet`,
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

export default palletizerOperationRoutes;
