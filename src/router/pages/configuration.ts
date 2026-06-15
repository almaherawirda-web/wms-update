const mainURL = "config";
const mainModule = "config";
const mainTitle = "Configuration";

const configurationRoutes = [
  {
    path: `/${mainURL}`,
    name: `${mainModule}`,
    component: () => import("@/components/page-layouts/GeneralPageLayout.vue"),
    meta: {
      breadcrumbs: [`${mainTitle}`],
    },
    children: [
      {
        path: `website/general`,
        name: `${mainModule}-website-general`,
        component: () => import("@/views/web-setting/General.vue"),
        meta: {
          pageTitle: `${mainTitle} - General`,
        },
      },
      {
        path: `website/appearance`,
        name: `${mainModule}-website-appearance`,
        component: () => import("@/views/web-setting/Appearance.vue"),
        meta: {
          pageTitle: `${mainTitle} - Appearance`,
        },
      },
    ],
  },
];

export default configurationRoutes;
