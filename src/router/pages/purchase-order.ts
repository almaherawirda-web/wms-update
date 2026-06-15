const mainURL = "purchase-orders";
const mainModule = "purchase-order";
const mainTitle = "Purchase Order";

const purchaseOrderRoutes = [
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
        component: () => import("@/views/purchase-order/Index.vue"),
        meta: {
          pageTitle: `${mainTitle}`,
          tools: {
            import: {
              url: `/${mainURL}/import`,
              label: "Import Data",
            },
          },
        },
      },
      {
        path: `daily`,
        name: `${mainModule}-daily`,
        component: () => import("@/views/purchase-order/Index.vue"),
        meta: {
          pageTitle: `${mainTitle} Today`,
        },
      },
      {
        path: `weekly`,
        name: `${mainModule}-weekly`,
        component: () => import("@/views/purchase-order/Index.vue"),
        meta: {
          pageTitle: `${mainTitle} Weekly`,
        },
      },
      {
        path: `monthly`,
        name: `${mainModule}-monthly`,
        component: () => import("@/views/purchase-order/Index.vue"),
        meta: {
          pageTitle: `${mainTitle} Monthly`,
        },
      },
      {
        path: `:uuid`,
        name: `${mainModule}-detail`,
        component: () => import("@/views/purchase-order/Detail.vue"),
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
        component: () => import("@/views/purchase-order/Add.vue"),
        meta: {
          pageTitle: `New ${mainTitle}`,
        },
      },
      {
        path: `:uuid/edit`,
        name: `${mainModule}-edit`,
        component: () => import("@/views/purchase-order/Edit.vue"),
        meta: {
          pageTitle: `Edit ${mainTitle}`,
        },
      },
      {
        path: `import`,
        name: `${mainModule}-import`,
        component: () => import("@/views/purchase-order/Import.vue"),
        meta: {
          pageTitle: `${mainTitle}`,
          tools: {
            back: {
              url: `/${mainURL}/list`,
              label: "Back",
            },
          },
        },
      },
    ],
  },
];

export default purchaseOrderRoutes;
