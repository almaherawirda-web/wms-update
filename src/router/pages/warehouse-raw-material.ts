const mainURL = "warehouse/raw-materials";
const mainModule = "warehouse-raw-material";
const mainTitle = "Warehouse Raw Material";

const warehouseRawMaterialRoutes = [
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
        component: () => import("@/views/warehouse-raw-material/Index.vue"),
        meta: {
          pageTitle: `${mainTitle}`,
          tools: {},
        },
      },
    ],
  },
];

export default warehouseRawMaterialRoutes;
