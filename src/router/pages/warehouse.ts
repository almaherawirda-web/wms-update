const mainURL = "warehouses";
const mainModule = "warehouse";
const mainTitle = "Warehouse";

const warehouseRoutes = [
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
        component: () => import("@/views/warehouse/Index.vue"),
        meta: {
          pageTitle: `${mainTitle}`,
          tools: {
            create: {
              url: `/${mainURL}/add`,
              label: "Add New",
            },
          },
        },
      },
      {
        path: `:uuid`,
        name: `${mainModule}-detail`,
        component: () => import("@/views/warehouse/Detail.vue"),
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
      {
        path: `add`,
        name: `${mainModule}-add`,
        component: () => import("@/views/warehouse/Add.vue"),
        meta: {
          pageTitle: `New ${mainTitle}`,
        },
      },
      {
        path: `edit`,
        name: `${mainModule}-edit`,
        component: () => import("@/views/warehouse/Edit.vue"),
        meta: {
          pageTitle: `Edit ${mainTitle}`,
        },
      },
    ],
  },
];

export default warehouseRoutes;
