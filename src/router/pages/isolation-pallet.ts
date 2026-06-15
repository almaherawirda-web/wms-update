const mainURL = "isolation-pallets";
const mainModule = "isolation-pallet";
const mainTitle = "Isolation Pallet";

const isolationPalletRoutes = [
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
        component: () => import("@/views/isolation-pallet/Index.vue"),
        meta: {
          pageTitle: `${mainTitle}`,
          tools: {},
        },
      },
      {
        path: `:uuid`,
        name: `${mainModule}-detail`,
        component: () => import("@/views/isolation-pallet/Detail.vue"),
        meta: {
          pageTitle: `Detail ${mainTitle}`,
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

export default isolationPalletRoutes;
