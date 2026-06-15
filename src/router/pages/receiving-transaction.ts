const mainURL = "receiving-transactions";
const mainModule = "receiving-transactions";
const mainTitle = "Receiving Transactions";

const receivingTransactionRoutes = [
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
        component: () => import("@/views/receiving-transaction/Index.vue"),
        meta: {
          pageTitle: `${mainTitle}`,
        },
      },
      {
        path: `:uuid`,
        name: `${mainModule}-detail`,
        component: () => import("@/views/receiving-transaction/Detail.vue"),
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
        path: `today`,
        name: `${mainModule}-today`,
        component: () => import("@/views/receiving-transaction/Truck.vue"),
        meta: {
          pageTitle: `Incoming Truck List`,
        },
      },
      {
        path: `scan`,
        name: `${mainModule}-scan`,
        component: () => import("@/views/receiving-transaction/Scan.vue"),
        meta: {
          pageTitle: `Receiving Transaction`,
        },
      },
      {
        path: `transaction/:uuid`,
        name: `${mainModule}-transaction`,
        component: () =>
          import("@/views/receiving-transaction/Transaction.vue"),
        meta: {
          pageTitle: `Receiving Transaction`,
        },
      },
    ],
  },
];

export default receivingTransactionRoutes;
