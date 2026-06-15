const mainURL = "quality-check-pallets";
const mainModule = "quality-check-pallet";
const mainTitle = "QC Pallet";

const qualityCheckPalletRoutes = [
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
        component: () => import("@/views/quality-check-pallet/Index.vue"),
        meta: {
          pageTitle: `${mainTitle}`,
          tools: {},
        },
      },
    ],
  },
];

export default qualityCheckPalletRoutes;
