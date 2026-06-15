const mainURL = "pallet/transactions";
const mainModule = "pallet-transaction";
const mainTitle = "Pallet Transaction";

const palletTransactionRoutes = [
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
        component: () => import("@/views/pallet-transaction/Index.vue"),
        meta: {
          pageTitle: `${mainTitle}`,
        },
      },
      {
        path: `:uuid`,
        name: `${mainModule}-detail`,
        component: () => import("@/views/pallet-transaction/Detail.vue"),
        meta: {
          pageTitle: `Detail ${mainTitle}`,
        },
      },
      {
        path: `add`,
        name: `${mainModule}-add`,
        component: () => import("@/views/pallet-transaction/Add.vue"),
        meta: {
          pageTitle: `New ${mainTitle}`,
        },
      },
      {
        path: `:uuid/edit`,
        name: `${mainModule}-edit`,
        component: () => import("@/views/pallet-transaction/Edit.vue"),
        meta: {
          pageTitle: `Edit ${mainTitle}`,
        },
      },
    ],
  },
];

export default palletTransactionRoutes;
