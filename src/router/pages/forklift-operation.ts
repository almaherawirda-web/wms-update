const mainURL = "forklift-operation";
const mainModule = "forklift-operation";
const mainTitle = "Forklift Operation";

const forkliftOperationRoutes = [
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
        component: () => import("@/views/forklift-operation/Dashboard.vue"),
        meta: {
          pageTitle: `Order Task`,
        },
      },
    ],
  },
];

export default forkliftOperationRoutes;
