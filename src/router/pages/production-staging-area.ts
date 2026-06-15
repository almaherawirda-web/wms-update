import productionStagingAreaMaterialTypeRoutes from "@/router/pages/production-staging-area-material-type";

const mainURL = "production-staging-areas";
const mainModule = "production-staging-area";
const mainTitle = "PSA (Production Staging Area)";

const productionStagingAreaRoutes = [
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
        component: () => import("@/views/production-staging-area/Index.vue"),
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
        path: `summary`,
        name: `${mainModule}-production-staging-area-summary`,
        component: () => import("@/views/prod/ProductionStagingArea.vue"),
        meta: {
          pageTitle: `Production Staging Area`,
        },
      },
      {
        path: `:uuid`,
        name: `${mainModule}-detail`,
        component: () => import("@/views/production-staging-area/Detail.vue"),
        meta: {
          pageTitle: `Detail ${mainTitle}`,
          tools: {
            back: {
              url: `/${mainURL}/list`,
              label: "Back",
            },
            edit: {
              url: `/${mainURL}`,
              label: "Edit",
            },
          },
        },
      },
      {
        path: `add`,
        name: `${mainModule}-add`,
        component: () => import("@/views/production-staging-area/Add.vue"),
        meta: {
          pageTitle: `New ${mainTitle}`,
        },
      },
      {
        path: `:uuid/edit`,
        name: `${mainModule}-edit`,
        component: () => import("@/views/production-staging-area/Edit.vue"),
        meta: {
          pageTitle: `Edit ${mainTitle}`,
        },
      },

      ...productionStagingAreaMaterialTypeRoutes,
    ],
  },
];

export default productionStagingAreaRoutes;
