const mainURL = "incoming-transactions";
const mainModule = "incoming-transaction";
const mainTitle = "Incoming Transactions";

const incomingTransactionRoutes = [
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
        component: () => import("@/views/incoming-transaction/Index.vue"),
        meta: {
          pageTitle: `${mainTitle}`,
        },
      },
      {
        path: `daily`,
        name: `${mainModule}-daily`,
        component: () => import("@/views/incoming-transaction/Index.vue"),
        meta: {
          pageTitle: `${mainTitle} Today`,
        },
      },
      {
        path: `weekly`,
        name: `${mainModule}-weekly`,
        component: () => import("@/views/incoming-transaction/Index.vue"),
        meta: {
          pageTitle: `${mainTitle} Weekly`,
        },
      },
      {
        path: `monthly`,
        name: `${mainModule}-monthly`,
        component: () => import("@/views/incoming-transaction/Index.vue"),
        meta: {
          pageTitle: `${mainTitle} Monthly`,
        },
      },
      {
        path: `:uuid`,
        name: `${mainModule}-detail`,
        component: () => import("@/views/incoming-transaction/Detail.vue"),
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
        path: `multiple-po-delivery`,
        name: `${mainModule}-add`,
        component: () => import("@/views/incoming-transaction/Add.vue"),
        meta: {
          pageTitle: `New ${mainTitle}`,
        },
      },
      {
        path: `:uuid/edit`,
        name: `${mainModule}-edit`,
        component: () => import("@/views/incoming-transaction/Edit.vue"),
        meta: {
          pageTitle: `Edit ${mainTitle}`,
        },
      },
    ],
  },
];

export default incomingTransactionRoutes;
