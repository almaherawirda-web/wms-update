const mainURL = "dispatch-orders";
const mainModule = "dispatch-order";
const mainTitle = "Dispatch Order";

const dispatchOrderRoutes = [
  {
    path: `/${mainURL}`,
    name: `${mainModule}`,
    component: () => import("@/components/page-layouts/GeneralPageLayout.vue"),
    meta: {
      breadcrumbs: [`${mainTitle}`],
    },
    children: [
      {
        path: `list`,
        name: `${mainModule}-index`,
        component: () => import("@/views/dispatch-order/Index.vue"),
        meta: {
          pageTitle: `${mainTitle}`,
        },
      },
      {
        path: `daily`,
        name: `${mainModule}-daily`,
        component: () => import("@/views/dispatch-order/Index.vue"),
        meta: {
          pageTitle: `${mainTitle}`,
        },
      },
      {
        path: `weekly`,
        name: `${mainModule}-weekly`,
        component: () => import("@/views/dispatch-order/Index.vue"),
        meta: {
          pageTitle: `${mainTitle}`,
        },
      },
      {
        path: `monthly`,
        name: `${mainModule}-monthly`,
        component: () => import("@/views/dispatch-order/Index.vue"),
        meta: {
          pageTitle: `${mainTitle}`,
        },
      },
      {
        path: `:uuid`,
        name: `${mainModule}-detail`,
        component: () => import("@/views/dispatch-order/Detail.vue"),
        meta: {
          pageTitle: `Detail ${mainTitle}`,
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
        component: () => import("@/views/dispatch-order/Add.vue"),
        meta: {
          pageTitle: `New ${mainTitle}`,
        },
      },
      {
        path: `staging-area`,
        name: `${mainModule}-staging-area`,
        component: () => import("@/views/dispatch-staging-area/Index.vue"),
        meta: {
          pageTitle: `Dispatch Staging Area`,
          tools: {},
        },
      },
    ],
  },
];

export default dispatchOrderRoutes;
